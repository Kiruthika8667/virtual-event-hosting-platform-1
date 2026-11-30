package com.virtualevent.platform.repository; import com.virtualevent.platform.model.Session; import org.springframework.data.jpa.repository.JpaRepository; import java.util.*;
public interface SessionRepository extends JpaRepository<Session,Long>{ List<Session> findByEventIdOrderByStartTimeAsc(Long eventId); }
