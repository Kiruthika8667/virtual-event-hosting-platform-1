package com.virtualevent.platform;

import com.virtualevent.platform.model.Role;
import com.virtualevent.platform.model.User;
import com.virtualevent.platform.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class PlatformApplication {
    public static void main(String[] args) {
        SpringApplication.run(PlatformApplication.class, args);
    }

    /**
     * Creates only the built-in administrator account.
     * No sample events, sessions or booths are inserted.
     * All event data shown in the UI comes from the database and is created by users.
     */
    @Bean
    CommandLineRunner seedAdmin(UserRepository users, PasswordEncoder encoder) {
        return args -> {
            if (!users.existsByEmail("admin@vep.local")) {
                User admin = new User();
                admin.setName("System Administrator");
                admin.setEmail("admin@vep.local");
                admin.setPassword(encoder.encode("Admin@12345"));
                admin.setRole(Role.ADMIN);
                admin.setEmailVerified(true);
                users.save(admin);
            }
        };
    }
}
