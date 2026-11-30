package com.virtualevent.platform.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.*;

@Entity @Table(name="events") @Getter @Setter @NoArgsConstructor
public class Event {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false,length=100) private String title;
 @Column(nullable=false,length=2000) private String description;
 @Enumerated(EnumType.STRING) @Column(nullable=false) private EventType type=EventType.CONFERENCE;
 @Column(nullable=false) private LocalDateTime dateTime;
 @Column(nullable=false) private String timeZone="Asia/Kolkata";
 @Column(nullable=false) private String organizerName;
 @Column(nullable=false,length=500) private String eventLink;
 @Enumerated(EnumType.STRING) @Column(nullable=false) private EventStatus status=EventStatus.DRAFT;
 @ManyToOne(fetch=FetchType.EAGER) private User organizer;
 @ElementCollection @CollectionTable(name="event_attendees",joinColumns=@JoinColumn(name="event_id")) @Column(name="attendee_name") private Set<String> attendees=new LinkedHashSet<>();
}
