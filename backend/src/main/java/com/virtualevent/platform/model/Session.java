package com.virtualevent.platform.model;
import jakarta.persistence.*; import lombok.*; import java.time.LocalDateTime;
@Entity @Table(name="sessions") @Getter @Setter @NoArgsConstructor
public class Session { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id; @Column(nullable=false) private String title; @Column(length=1500) private String description; @Enumerated(EnumType.STRING) private SessionType type; private LocalDateTime startTime; private LocalDateTime endTime; private String speakerName; private String moderatorName; private String streamKey; @ManyToOne(optional=false) private Event event; }
