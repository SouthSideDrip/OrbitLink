package com.orbitlink.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.OffsetDateTime;
import jakarta.validation.constraints.Positive;
import org.hibernate.annotations.CreationTimestamp;

@Entity
@Table(name = "orders")
public class OrderEntity {
            @Id 
            @GeneratedValue (strategy = GenerationType.IDENTITY)
            private Long id;


            @ManyToOne(fetch = FetchType.LAZY, optional = false)
            @JoinColumn (name ="user_id", nullable = false)
            private UserEntity user;

            @Positive 
            @Column(name = "total_price",nullable = false, precision = 12, scale=2 )
            private BigDecimal totalPrice;

            @CreationTimestamp 
            @Column (name = "purchase_date", nullable = false , updatable = false )
            private OffsetDateTime purchaseDate;

            
        

     public OrderEntity(){

     }
            

     public OrderEntity(

    
         UserEntity user,
         BigDecimal totalPrice
     ){
        
        this.user= user;
        this.totalPrice = totalPrice;
        
     }


     public Long getId() {
         return id;
     }


     public UserEntity getUser() {
         return user;
     }


     public BigDecimal getTotalPrice() {
         return totalPrice;
     }


     public OffsetDateTime getPurchaseDate() {
         return purchaseDate;
     }



}