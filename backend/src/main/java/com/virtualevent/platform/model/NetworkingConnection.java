package com.virtualevent.platform.model;
import jakarta.persistence.*; import lombok.*; import java.time.LocalDateTime;
@Entity @Table(name="networking_connections",uniqueConstraints=@UniqueConstraint(columnNames={"requester_id","receiver_id","event_id"})) @Getter @Setter @NoArgsConstructor
public class NetworkingConnection { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id; @ManyToOne(optional=false) private User requester; @ManyToOne(optional=false) private User receiver; @ManyToOne(optional=false) private Event event; private String status="PENDING"; private LocalDateTime createdAt=LocalDateTime.now(); }
