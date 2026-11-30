package com.virtualevent.platform.repository; import com.virtualevent.platform.model.Booth; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface BoothRepository extends JpaRepository<Booth,Long>{ List<Booth> findByEventId(Long eventId); }
