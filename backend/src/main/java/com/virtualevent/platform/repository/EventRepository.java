package com.virtualevent.platform.repository; import com.virtualevent.platform.model.Event; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface EventRepository extends JpaRepository<Event,Long>{ List<Event> findByStatusOrderByDateTimeAsc(com.virtualevent.platform.model.EventStatus status); }
