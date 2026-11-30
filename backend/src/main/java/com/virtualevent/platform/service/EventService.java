package com.virtualevent.platform.service;

import com.virtualevent.platform.dto.EventRequest;
import com.virtualevent.platform.exception.ApiException;
import com.virtualevent.platform.model.*;
import com.virtualevent.platform.repository.EventRepository;
import com.virtualevent.platform.repository.RegistrationRepository;
import com.virtualevent.platform.security.CurrentUser;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;

@Service
public class EventService {
    private final EventRepository events;
    private final RegistrationRepository registrations;
    private final CurrentUser current;

    public EventService(EventRepository events, RegistrationRepository registrations, CurrentUser current) {
        this.events = events;
        this.registrations = registrations;
        this.current = current;
    }

    @Transactional(readOnly = true)
    public List<Event> all() {
        return events.findAll().stream()
            .sorted(Comparator.comparing(Event::getDateTime))
            .toList();
    }

    public Event create(EventRequest r, Authentication a) {
        User u = requireOrganizer(a);
        Event e = new Event();
        apply(e, r);
        e.setOrganizer(u);
        return events.save(e);
    }

    public Event update(Long id, EventRequest r, Authentication a) {
        Event e = get(id);
        requireOwnerOrAdmin(e, a);
        apply(e, r);
        return events.save(e);
    }

    public void delete(Long id, Authentication a) {
        Event e = get(id);
        requireOwnerOrAdmin(e, a);
        events.delete(e);
    }

    @Transactional(readOnly = true)
    public Event get(Long id) {
        return events.findById(id).orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Event not found"));
    }

    public Event publish(Long id, Authentication a) {
        Event e = get(id);
        requireOwnerOrAdmin(e, a);
        if (e.getStatus() != EventStatus.DRAFT) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Only draft events can be published");
        }
        e.setStatus(EventStatus.PUBLISHED);
        return events.save(e);
    }

    public Event status(Long id, EventStatus status, Authentication a) {
        Event e = get(id);
        requireOwnerOrAdmin(e, a);
        if (status == null) throw new ApiException(HttpStatus.BAD_REQUEST, "Status is required");
        e.setStatus(status);
        return events.save(e);
    }

    public Event rsvp(Long id, String attendee, Authentication a) {
        if (attendee == null || attendee.trim().length() < 2 || attendee.trim().length() > 100) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Attendee name must contain 2 to 100 characters");
        }
        Event e = get(id);
        if (e.getStatus() != EventStatus.PUBLISHED && e.getStatus() != EventStatus.LIVE) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "RSVP is available only for published or live events");
        }
        User u = current.get(a);
        if (registrations.existsByEventIdAndUserId(id, u.getId())) {
            throw new ApiException(HttpStatus.CONFLICT, "You already registered for this event");
        }
        Registration registration = new Registration();
        registration.setEvent(e);
        registration.setUser(u);
        registrations.save(registration);
        e.getAttendees().add(attendee.trim());
        return events.save(e);
    }

    public Map<String, Object> eventAnalytics(Long id) {
        Event e = get(id);
        return Map.of(
            "eventId", id,
            "title", e.getTitle(),
            "status", e.getStatus(),
            "attendeeCount", e.getAttendees().size(),
            "eventType", e.getType()
        );
    }

    private void apply(Event e, EventRequest r) {
        e.setTitle(r.title().trim());
        e.setDescription(r.description().trim());
        e.setType(r.type());
        e.setDateTime(r.dateTime());
        e.setTimeZone(r.timeZone() == null || r.timeZone().isBlank() ? "Asia/Kolkata" : r.timeZone().trim());
        e.setOrganizerName(r.organizerName().trim());
        e.setEventLink(r.eventLink().trim());
        if (e.getStatus() == null) e.setStatus(EventStatus.DRAFT);
    }

    private User requireOrganizer(Authentication a) {
        User u = current.get(a);
        if (u.getRole() != Role.ORGANIZER && u.getRole() != Role.ADMIN) {
            throw new ApiException(HttpStatus.FORBIDDEN, "Only Organizer or Admin can create events. Log in with an Organizer account.");
        }
        return u;
    }

    private void requireOwnerOrAdmin(Event e, Authentication a) {
        User u = current.get(a);
        if (u.getRole() != Role.ADMIN && (e.getOrganizer() == null || !Objects.equals(e.getOrganizer().getId(), u.getId()))) {
            throw new ApiException(HttpStatus.FORBIDDEN, "You can manage only your own events");
        }
    }
}
