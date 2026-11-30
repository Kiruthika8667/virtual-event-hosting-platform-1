package com.virtualevent.platform.model;
import jakarta.persistence.*; import lombok.*; import java.time.LocalDateTime;
@Entity @Table(name="registrations",uniqueConstraints=@UniqueConstraint(columnNames={"event_id","user_id"})) @Getter @Setter @NoArgsConstructor
public class Registration { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id; @ManyToOne(optional=false) private Event event; @ManyToOne(optional=false) private User user; private LocalDateTime registeredAt=LocalDateTime.now(); private String ticketTier="FREE"; }
