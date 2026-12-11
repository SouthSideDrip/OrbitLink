package com.orbitlink.entity;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Column;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Positive;
import org.hibernate.annotations.CreationTimestamp;

@Entity
@Table(name = "services")
public class ServiceEntity {


        @Id 
        @GeneratedValue (strategy = GenerationType.IDENTITY)
        private  Long id;
        @Column (name = "name",nullable = false, length = 250)
        private String name;

        @Column (name = "description" , columnDefinition = "TEXT", nullable = false )
        private String description;

        @Positive 
        @Column (name = "price",nullable = false, precision = 10, scale = 2)
        private BigDecimal price;

        @Min (0)
        @Column (name = "stock", nullable = false )
        private Integer stock;
        @Min (1)
        @Column (name = "duration_minutes", nullable = false )
        private Integer durationMinutes;

        @Column(name = "frequency_band"  , length = 50)
        private String frequencyBand;

        @Column (name ="image_url" , length = 500)
        private String imageUrl;

        @Column (name = "is_active",nullable = false)
        private Boolean isActive = true;

        @CreationTimestamp 
        @Column (name = "created_at" ,nullable = false,updatable = false)
        private OffsetDateTime createdAt;

    public ServiceEntity(){

    }
     public ServiceEntity(
        String name,
        String description,
        BigDecimal price,
        Integer stock,
        Integer durationMinutes,
        String frequencyBand,
        String imageUrl
     ) {
        this.name = name;
        this.description = description;
        this.price = price;
        this.stock = stock;
        this.durationMinutes = durationMinutes;
        this.frequencyBand = frequencyBand;
        this.imageUrl = imageUrl;
        
     }
     public Long getId() {
         return id;
     }
     public String getName() {
         return name;
     }
     public void setName(String name) {
         this.name = name;
     }
     public String getDescription() {
         return description;
     }
     public void setDescription(String description) {
         this.description = description;
     }
     public BigDecimal getPrice() {
         return price;
     }
     public void setPrice(BigDecimal price) {
         this.price = price;
     }
     public Integer getStock() {
         return stock;
     }
     public void setStock(Integer stock) {
         this.stock = stock;
     }
     public Integer getDurationMinutes() {
         return durationMinutes;
     }
     public void setDurationMinutes(Integer durationMinutes) {
         this.durationMinutes = durationMinutes;
     }
     public String getFrequencyBand() {
         return frequencyBand;
     }
     public void setFrequencyBand(String frequencyBand) {
         this.frequencyBand = frequencyBand;
     }
     public String getImageUrl() {
         return imageUrl;
     }
     public void setImageUrl(String imageUrl) {
         this.imageUrl = imageUrl;
     }
     public Boolean getIsActive() {
         return isActive;
     }
     public void setIsActive(Boolean isActive) {
         this.isActive = isActive;
     }
     public OffsetDateTime getCreatedAt() {
         return createdAt;
     }
    
}