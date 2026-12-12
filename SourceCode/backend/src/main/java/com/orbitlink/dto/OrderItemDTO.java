package com.orbitlink.dto;

import java.math.BigDecimal;

public class OrderItemDTO {
            private Long id;
            private Long serviceId;
            private String serviceName;
            private Integer quantity;
            private BigDecimal unitPrice;
            private BigDecimal subtotal;



            public OrderItemDTO(
                Long id,
                Long serviceId,
                String serviceName,
                Integer quantity,
                BigDecimal unitPrice,
                BigDecimal subtotal
            ){
                this.id = id;
                this.serviceId = serviceId;
                this.serviceName = serviceName;
                this.unitPrice= unitPrice;
                this.quantity = quantity;
                this.subtotal = subtotal;
                
            }



            public Long getId() {
                return id;
            }



            public Long getServiceId() {
                return serviceId;
            }



            public String getServiceName() {
                return serviceName;
            }



            public Integer getQuantity() {
                return quantity;
            }



            public BigDecimal getUnitPrice() {
                return unitPrice;
            }



            public BigDecimal getSubtotal() {
                return subtotal;
            }

}
