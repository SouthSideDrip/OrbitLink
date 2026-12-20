package com.orbitlink.dto;

import java.math.BigDecimal;
import java.util.List;

public final class StoreRequest {

    private StoreRequest() {}

    public record Item(
        long serviceId,
        int quantity
    ) {}

    public record Checkout(
        List<Item> items
    ) {}

    public record Message(
        String text
    ) {}

    public record Stock(
        Integer stock,
        Integer previous
    ) {}

    public record Product(
        String name,
        String description,
        BigDecimal price,
        Integer stock,
        Integer durationMinutes,
        String frequencyBand,
        String imageUrl
    ) {}
}