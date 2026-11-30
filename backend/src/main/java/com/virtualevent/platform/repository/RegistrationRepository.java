package com.virtualevent.platform.repository; import com.virtualevent.platform.model.Registration; import org.springframework.data.jpa.repository.JpaRepository;
public interface RegistrationRepository extends JpaRepository<Registration,Long>{ boolean existsByEventIdAndUserId(Long e,Long u); long countByEventId(Long e); }
