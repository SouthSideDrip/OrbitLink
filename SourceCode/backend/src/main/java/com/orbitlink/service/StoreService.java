package com.orbitlink.service;

import com.orbitlink.dto.StoreRequest.*;
import com.orbitlink.repository.StoreRepository;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import static org.springframework.http.HttpStatus.*;

@Service
public class StoreService {

    private final StoreRepository storeRepository;

    public StoreService(StoreRepository storeRepository) {
        this.storeRepository = storeRepository;
    }

    private long getUserId(String firebaseUid) {

        Long userId = storeRepository.findUserId(firebaseUid);

        if (userId == null) {
            throw new ResponseStatusException(
                CONFLICT,
                "User profile has not been synchronized."
            );
        }

        return userId;
    }

    private String validateText(
        String value,
        int maxLength
    ) {

        if (
            value == null ||
            value.isBlank() ||
            value.strip().length() > maxLength
        ) {

            throw new ResponseStatusException(
                BAD_REQUEST,
                "Invalid text field."
            );
        }

        return value.strip();
    }

    private int validateStock(Integer stock) {

        if (stock == null || stock < 0) {

            throw new ResponseStatusException(
                BAD_REQUEST,
                "Stock cannot be negative."
            );
        }

        return stock;
    }

    @Transactional
    public Map<String, Object> checkout(
        String firebaseUid,
        Checkout request
    ) {

        long userId = getUserId(firebaseUid);

        if (
            request.items() == null ||
            request.items().isEmpty() ||
            request.items().size() > 100
        ) {

            throw new ResponseStatusException(
                BAD_REQUEST,
                "Invalid shopping cart."
            );
        }

        Map<Long, Integer> quantities = new TreeMap<>();

        Map<Long, BigDecimal> prices = new HashMap<>();

        for (Item item : request.items()) {

            if (
                item == null ||
                item.serviceId() <= 0 ||
                item.quantity() <= 0 ||
                quantities.containsKey(item.serviceId())
            ) {

                throw new ResponseStatusException(
                    BAD_REQUEST,
                    "Invalid cart item."
                );
            }

            quantities.put(
                item.serviceId(),
                item.quantity()
            );
        }

        BigDecimal totalPrice = BigDecimal.ZERO;

        for (Map.Entry<Long, Integer> entry
                : quantities.entrySet()) {

            long serviceId = entry.getKey();

            int quantity = entry.getValue();

            BigDecimal price =
                storeRepository.reserveStock(
                    serviceId,
                    quantity
                );

            if (price == null) {

                throw new ResponseStatusException(
                    CONFLICT,
                    "Insufficient stock or unavailable service."
                );
            }

            prices.put(serviceId, price);

            totalPrice = totalPrice.add(
                price.multiply(
                    BigDecimal.valueOf(quantity)
                )
            );
        }

        if (
            totalPrice.signum() <= 0 ||
            totalPrice.compareTo(
                new BigDecimal("9999999999.99")
            ) > 0
        ) {

            throw new ResponseStatusException(
                BAD_REQUEST,
                "Invalid order total."
            );
        }

        long orderId = storeRepository.createOrder(
            userId,
            totalPrice
        );

        for (Map.Entry<Long, Integer> entry
                : quantities.entrySet()) {

            storeRepository.createOrderItem(
                orderId,
                entry.getKey(),
                entry.getValue(),
                prices.get(entry.getKey())
            );
        }

        return Map.of(
            "id", orderId,
            "total", totalPrice
        );
    }

    public List<Map<String, Object>> getOrderHistory(
        String firebaseUid
    ) {

        return storeRepository.getOrderHistory(
            getUserId(firebaseUid)
        );
    }

    public void askQuestion(
        String firebaseUid,
        long serviceId,
        Message request
    ) {

        long userId = getUserId(firebaseUid);

        String question = validateText(
            request.text(),
            1000
        );

        boolean created =
            storeRepository.createQuestion(
                userId,
                serviceId,
                question
            );

        if (!created) {

            throw new ResponseStatusException(
                NOT_FOUND,
                "Service not found."
            );
        }
    }

    public List<Map<String, Object>> getMyQuestions(
        String firebaseUid
    ) {

        return storeRepository.getQuestions(
            getUserId(firebaseUid)
        );
    }

    public List<Map<String, Object>> getAllQuestions() {

        return storeRepository.getQuestions(null);
    }

    public void answerQuestion(
        String firebaseUid,
        long questionId,
        Message request
    ) {

        long adminId = getUserId(firebaseUid);

        String answer = validateText(
            request.text(),
            1000
        );

        boolean updated =
            storeRepository.answerQuestion(
                adminId,
                questionId,
                answer
            );

        if (!updated) {

            throw new ResponseStatusException(
                CONFLICT,
                "Question not found or already answered."
            );
        }
    }

    public void updateStock(
        long serviceId,
        Stock request
    ) {

        int stock = validateStock(
            request.stock()
        );

        int previous = validateStock(
            request.previous()
        );

        boolean updated =
            storeRepository.updateStock(
                serviceId,
                stock,
                previous
            );

        if (!updated) {

            throw new ResponseStatusException(
                CONFLICT,
                "Stock changed. Refresh and try again."
            );
        }
    }

    public long createService(Product request) {

        if (
            request.price() == null ||
            request.price().signum() <= 0 ||
            request.price().scale() > 2 ||
            request.price().compareTo(
                new BigDecimal("99999999.99")
            ) > 0
        ) {

            throw new ResponseStatusException(
                BAD_REQUEST,
                "Invalid service price."
            );
        }

        if (
            request.durationMinutes() == null ||
            request.durationMinutes() <= 0
        ) {

            throw new ResponseStatusException(
                BAD_REQUEST,
                "Invalid service duration."
            );
        }

        String imageUrl = validateText(
            request.imageUrl(),
            200
        );

        if (!imageUrl.matches(
            "/images/[a-zA-Z0-9_-]+[.](jpg|jpeg|png|webp)"
        )) {

            throw new ResponseStatusException(
                BAD_REQUEST,
                "Invalid image path."
            );
        }

        String frequencyBand =
            request.frequencyBand();

        if (
            frequencyBand != null &&
            !frequencyBand.isBlank()
        ) {

            frequencyBand = validateText(
                frequencyBand,
                30
            );

        } else {

            frequencyBand = null;
        }

        return storeRepository.createService(
            validateText(request.name(), 100),
            validateText(request.description(), 500),
            request.price(),
            validateStock(request.stock()),
            request.durationMinutes(),
            frequencyBand,
            imageUrl
        );
    }

    @Transactional
    public void deactivateService(
        long serviceId
    ) {

        if (serviceId <= 0) {

            throw new ResponseStatusException(
                BAD_REQUEST,
                "Invalid service ID."
            );
        }

        boolean updated =
            storeRepository.deactivateService(
                serviceId
            );

        if (!updated) {

            throw new ResponseStatusException(
                NOT_FOUND,
                "Service not found or already inactive."
            );
        }
    }
}