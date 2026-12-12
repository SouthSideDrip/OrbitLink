package com.orbitlink.entity;

import jakarta.persistence.*;
import java.time.OffsetDateTime;
import org.hibernate.annotations.CreationTimestamp;

@Entity
@Table(name = "users")
public class UserEntity {

    @Column (name = "firebase_uid", nullable = false , unique = true,length = 128)
    private  String firebaseUid;
    
    @Id 
    @GeneratedValue (strategy = GenerationType.IDENTITY)
    private Long id;

    @CreationTimestamp
    @Column  (name ="created_at",nullable=false , updatable = false)
    private OffsetDateTime createdAt;

    @Column (name ="name",length = 100,nullable = false)
    private String name;

    @Column (name = "email", nullable = false , unique = true , length = 255)
    private String email;


    @Enumerated (EnumType.STRING)
    @Column (name =  "role", nullable = false , length = 20 )
    private Role role = Role.USER;


    public UserEntity(){

    }

    public UserEntity(

        String firebaseUid,
        String name,
        String email
    )
    {

        this.firebaseUid = firebaseUid;
        this.name = name;
        this.email = email;

    }

    public void setName(String name) {
        this.name = name;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public void setRole(Role role) {
        this.role = role;
    }

    public String getFirebaseUid() {
        return firebaseUid;
    }

    public Long getId() {
        return id;
    }

    public OffsetDateTime getCreatedAt() {
        return createdAt;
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

}   