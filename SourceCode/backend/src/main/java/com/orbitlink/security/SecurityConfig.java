package com.orbitlink.security;

import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Bean;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.config.Customizer;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import java.util.List;

@Configuration
@EnableMethodSecurity 
public class SecurityConfig {


        @Bean
        public SecurityFilterChain securityFilterChain(HttpSecurity http ) throws Exception
         {

             http.cors(Customizer.withDefaults());
            http.authorizeHttpRequests(auth -> auth
                .requestMatchers(HttpMethod.GET,"/api/services").permitAll()
                .anyRequest().authenticated()
            );


            http.sessionManagement(session -> session
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            );

            http.oauth2ResourceServer(oauth2 -> oauth2
                .jwt(Customizer.withDefaults())
            );
            return http.build();
        } 

        @Bean
        public UrlBasedCorsConfigurationSource corsConfigurationSource() {

            CorsConfiguration config = new CorsConfiguration();

            config.setAllowedOrigins(
                List.of("http://localhost:5173")
            );

            config.setAllowedMethods(
                List.of("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS")
            );

            config.setAllowedHeaders(
                List.of("Authorization", "Content-Type")
            );

            UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();

            source.registerCorsConfiguration("/api/**", config);

            return source;
        }


}
