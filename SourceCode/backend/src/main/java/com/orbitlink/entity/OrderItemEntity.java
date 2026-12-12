package com.orbitlink.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Positive;

@Entity
@Table(name = "order_items")
public class OrderItemEntity {
            

            @Id 
            @GeneratedValue (strategy = GenerationType.IDENTITY)
            private Long id;

            @ManyToOne (fetch = FetchType.LAZY, optional = false)
            @JoinColumn (name = "order_id",nullable = false)
            private OrderEntity order;

            @ManyToOne (fetch = FetchType.LAZY,optional = false)
            @JoinColumn (name = "service_id",nullable = false)
            private ServiceEntity service;


            @Min(1)
            @Column(name = "quantity",nullable = false) 
            private Integer quantity;
        
            @Positive 
            @Column (name = "unit_price",nullable = false,precision = 10,scale = 2)
            private BigDecimal unitPrice;

        public OrderItemEntity(){}

        public OrderItemEntity(
            OrderEntity order,
            ServiceEntity service,
            Integer quantity,
            BigDecimal unitPrice
        ){

            this.order = order;
            this.service = service;
            this.quantity = quantity;
            this.unitPrice = unitPrice;
            
        }

        public Long getId() {
            return id;
        }

        public OrderEntity getOrder() {
            return order;
        }

        public ServiceEntity getService() {
            return service;
        }

        public Integer getQuantity() {
            return quantity;
        }

        public BigDecimal getUnitPrice() {
            return unitPrice;
        }
        
}