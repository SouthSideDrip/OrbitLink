package com.orbitlink.dto;
import java.math.BigDecimal;
public class ServiceDTO {

    private Long id;
    private String name;
    private String description;
    private BigDecimal price;
    private Integer stock;
    private Integer durationMinutes;
    private String frequencyBand;
    private String imageUrl;

    public ServiceDTO(
        Long id,
        String name,
        String description,
        BigDecimal price,
        Integer stock,
        Integer durationMinutes,
        String frequencyBand,
        String imageUrl
    ){
        this.id = id;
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

    public String getDescription() {
        return description;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public Integer getStock() {
        return stock;
    }

    public Integer getDurationMinutes() {
        return durationMinutes;
    }

    public String getFrequencyBand() {
        return frequencyBand;
    }

    public String getImageUrl() {
        return imageUrl;
    }
    
}
