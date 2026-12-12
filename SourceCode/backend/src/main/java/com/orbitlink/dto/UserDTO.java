package com.orbitlink.dto;

import com.orbitlink.entity.Role;
import java.time.OffsetDateTime;

public class UserDTO {
            private Long id;
            private String name;
            private String email;
            private Role role;
            private OffsetDateTime createdAt;




            public UserDTO(
                Long id,
                String name,
                String email,
                Role role,
                OffsetDateTime createdAt
            ){
                this.id = id;
                this.email = email;
                this.name = name;
                this.role = role;
                this.createdAt = createdAt;
                
            }




            public Long getId() {
                return id;
            }




            public String getName() {
                return name;
            }




            public String getEmail() {
                return email;
            }




            public Role getRole() {
                return role;
            }




            public OffsetDateTime getCreatedAt() {
                return createdAt;
            }
}