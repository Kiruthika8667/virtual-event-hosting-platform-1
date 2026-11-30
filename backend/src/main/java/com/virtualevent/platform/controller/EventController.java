package com.virtualevent.platform.controller;

import com.virtualevent.platform.dto.EventRequest;
import com.virtualevent.platform.model.Event;
import com.virtualevent.platform.model.EventStatus;
import com.virtualevent.platform.service.EventService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/events")
public class EventController {
    private final EventService service;

    public EventController(EventService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<List<Event>> getAllEvents() {
        return ResponseEntity.ok(service.all());
    }

    @PostMapping
    public ResponseEntity<Event> createEvent(@Valid @RequestBody EventRequest request, Authentication authentication) {
        return ResponseEntity.ok(service.create(request, authentication));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Event> get(@PathVariable Long id) {
        return ResponseEntity.ok(service.get(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Event> update(@PathVariable Long id, @Valid @RequestBody EventRequest request, Authentication authentication) {
        return ResponseEntity.ok(service.update(id, request, authentication));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id, Authentication authentication) {
        service.delete(id, authentication);
        return ResponseEntity.noContent().build();
    }

    // Supports both the SRS-style query parameter and the JSON body used by the React client.
    @PostMapping("/{id}/rsvp")
    public ResponseEntity<Event> rsvp(@PathVariable Long id,
                                      @RequestParam(required = false) String attendee,
                                      @RequestBody(required = false) Map<String, String> body,
                                      Authentication authentication) {
        String name = attendee;
        if ((name == null || name.isBlank()) && body != null) {
            name = body.get("attendeeName");
        }
        return ResponseEntity.ok(service.rsvp(id, name, authentication));
    }

    @PostMapping("/{id}/publish")
    public ResponseEntity<Event> publish(@PathVariable Long id, Authentication authentication) {
        return ResponseEntity.ok(service.publish(id, authentication));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Event> status(@PathVariable Long id, @RequestParam EventStatus status, Authentication authentication) {
        return ResponseEntity.ok(service.status(id, status, authentication));
    }

    @GetMapping("/{id}/analytics")
    public Map<String, Object> analytics(@PathVariable Long id) {
        return service.eventAnalytics(id);
    }
}
