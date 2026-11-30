package com.virtualevent.platform.config;
import org.springframework.beans.factory.annotation.Value; import org.springframework.context.annotation.Configuration; import org.springframework.web.servlet.config.annotation.*;
@Configuration public class CORSConfig implements WebMvcConfigurer { @Value("${app.frontend-url:http://localhost:8081}") String frontend; public void addCorsMappings(CorsRegistry r){r.addMapping("/**").allowedOrigins(frontend,"http://localhost:3000").allowedMethods("GET","POST","PUT","DELETE","OPTIONS").allowedHeaders("*").allowCredentials(true);}}
