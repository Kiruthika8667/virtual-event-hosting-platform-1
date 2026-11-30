package com.virtualevent.platform.model;
import jakarta.persistence.*; import lombok.*;
@Entity @Table(name="booths") @Getter @Setter @NoArgsConstructor
public class Booth { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id; @Column(nullable=false) private String name; @Column(length=1000) private String description; private String logoUrl; private String websiteUrl; @ManyToOne(optional=false) private Event event; @ManyToOne(optional=false) private User owner; private long visits; private long leads; }
