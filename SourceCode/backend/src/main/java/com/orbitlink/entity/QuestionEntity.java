package com.orbitlink.entity;

import jakarta.persistence.*;
import java.time.OffsetDateTime;
import org.hibernate.annotations.CreationTimestamp;

@Entity
@Table(name = "questions")
public class QuestionEntity {


            @Id 
            @GeneratedValue (strategy = GenerationType.IDENTITY)
            private Long id;

            @ManyToOne (fetch = FetchType.LAZY, optional = false)
            @JoinColumn (name = "user_id",nullable = false)
            private UserEntity user;

            @ManyToOne (fetch = FetchType.LAZY,optional = false)
            @JoinColumn (name = "service_id",nullable = false)
            private ServiceEntity service;


            @CreationTimestamp
            @Column  (name ="created_at",nullable=false , updatable = false)
            private OffsetDateTime createdAt;

            @Column (name = "answered_at",nullable = true )
            private OffsetDateTime answeredAt;

            @ManyToOne (fetch = FetchType.LAZY,optional = true)
            @JoinColumn (name = "answered_by",nullable = true)
            private UserEntity answeredBy;

            @Column (name = "answer",nullable = true,columnDefinition = "TEXT")
            private String answer;


            @Column (name = "question",nullable = false,columnDefinition = "TEXT")
            private String question;


            public QuestionEntity(){}

            public QuestionEntity(
                UserEntity user,
                ServiceEntity service,
                String question
            ){

                this.user=user;
                this.service = service;
                this.question=question;
                
            }

            public void answerQuestion(String answer, UserEntity admin){
                this.answer = answer;
                this.answeredBy = admin;
                this.answeredAt = OffsetDateTime.now();
            }

            public Long getId() {
                return id;
            }

            public UserEntity getUser() {
                return user;
            }

            public ServiceEntity getService() {
                return service;
            }

            public OffsetDateTime getCreatedAt() {
                return createdAt;
            }

            public OffsetDateTime getAnsweredAt() {
                return answeredAt;
            }

            public UserEntity getAnsweredBy() {
                return answeredBy;
            }

            public String getAnswer() {
                return answer;
            }

            public String getQuestion() {
                return question;
            }

    

}