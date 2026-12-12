package com.orbitlink.dto;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.List;

public class OrderDTO {
       private  Long id;
       private Long userId;
       private BigDecimal totalPrice;
       private OffsetDateTime purchaseDate;
       private List<OrderItemDTO> items;


       public OrderDTO(
        Long id,
        Long userId,
        BigDecimal totalPrice,
        OffsetDateTime purchaseDate,
        List<OrderItemDTO> items
       ){
        this.id = id;
        this.userId=userId;
        this.totalPrice = totalPrice;
        this.purchaseDate = purchaseDate;
        this.items = items;
        
       }


       public Long getId() {
           return id;
       }


       public Long getUserId() {
           return userId;
       }


       public BigDecimal getTotalPrice() {
           return totalPrice;
       }


       public OffsetDateTime getPurchaseDate() {
           return purchaseDate;
       }


       public List<OrderItemDTO> getItems() {
           return items;
       }

}