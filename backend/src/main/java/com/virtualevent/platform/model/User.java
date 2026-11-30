package com.virtualevent.platform.model;

import jakarta.persistence.*; import jakarta.validation.constraints.NotBlank; import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.*;

@Entity @Table(name="users") @Getter @Setter @NoArgsConstructor
public class User {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @NotBlank private String name;
 @Column(unique=true,nullable=false) private String email;
 @JsonIgnore
 @Column(nullable=false) private String password;
 @Enumerated(EnumType.STRING) @Column(nullable=false) private Role role=Role.ATTENDEE;
 private boolean emailVerified;
}
