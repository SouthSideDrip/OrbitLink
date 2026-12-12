package com.orbitlink.dto;

import java.time.OffsetDateTime;

public class QuestionDTO {  

            private Long id;
            private Long userId;
            private String userName;
            private  String serviceName;
            private Long serviceId;
            private String question;
            private String answer;
            private String answeredByName;
            private OffsetDateTime createdAt;
            private OffsetDateTime answeredAt;

            public QuestionDTO(
                Long id,
                Long userId,
                String userName,
                Long serviceId,
                String serviceName,
                String question,
                String answer,
                String answeredByName,
                OffsetDateTime createdAt,
                OffsetDateTime answeredAt
            ){

                this.id = id;
                this.userId=userId;
                this.userName = userName;
                this.serviceId = serviceId;
                this.serviceName = serviceName;
                this.question = question;
                this.answer = answer;
                this.answeredByName = answeredByName;
                this.createdAt=createdAt;
                this.answeredAt = answeredAt;
                
            }

            public Long getId() {
                return id;
            }

            public Long getUserId() {
                return userId;
            }

            public String getUserName() {
                return userName;
            }

            public String getServiceName() {
                return serviceName;
            }

            public Long getServiceId() {
                return serviceId;
            }

            public String getQuestion() {
                return question;
            }

            public String getAnswer() {
                return answer;
            }

            public String getAnsweredByName() {
                return answeredByName;
            }

            public OffsetDateTime getCreatedAt() {
                return createdAt;
            }

            public OffsetDateTime getAnsweredAt() {
                return answeredAt;
            }
    
}
