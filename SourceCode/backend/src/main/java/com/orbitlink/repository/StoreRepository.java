package com.orbitlink.repository;

import java.util.List;
import java.util.Map;
import java.math.BigDecimal;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class StoreRepository {

    private final JdbcTemplate db;

    public StoreRepository(JdbcTemplate db) {
        this.db = db;
    }

    public Long findUserId(String firebaseUid) {

        return db.query(
            "SELECT id FROM users WHERE firebase_uid = ?",
            rs -> {
                if (rs.next()) {
                    return rs.getLong("id");
                }
                return null;
            },
            firebaseUid
        );
    }

    public BigDecimal reserveStock(
        long serviceId,
        int quantity
    ) {

        String sql = """
            UPDATE services
            SET stock = stock - ?
            WHERE id = ?
            AND is_active = true
            AND stock >= ?
            RETURNING price
            """;

        return db.query(
            sql,
            rs -> {
                if (rs.next()) {
                    return rs.getBigDecimal("price");
                }
                return null;
            },
            quantity,
            serviceId,
            quantity
        );
    }

    public long createOrder(
        long userId,
        BigDecimal totalPrice
    ) {

        String sql = """
            INSERT INTO orders (
                user_id,
                total_price
            )
            VALUES (?, ?)
            RETURNING id
            """;

        return db.queryForObject(
            sql,
            Long.class,
            userId,
            totalPrice
        );
    }

    public void createOrderItem(
        long orderId,
        long serviceId,
        int quantity,
        BigDecimal unitPrice
    ) {

        String sql = """
            INSERT INTO order_items (
                order_id,
                service_id,
                quantity,
                unit_price
            )
            VALUES (?, ?, ?, ?)
            """;

        db.update(
            sql,
            orderId,
            serviceId,
            quantity,
            unitPrice
        );
    }

    public List<Map<String, Object>> getOrderHistory(
        long userId
    ) {

        String sql = """
            SELECT
                o.id,
                o.purchase_date::text AS purchased,
                o.total_price,
                s.name,
                i.quantity,
                i.unit_price
            FROM orders o
            JOIN order_items i
                ON i.order_id = o.id
            JOIN services s
                ON s.id = i.service_id
            WHERE o.user_id = ?
            ORDER BY
                o.purchase_date DESC,
                o.id DESC,
                s.id
            """;

        return db.queryForList(sql, userId);
    }

    public boolean createQuestion(
        long userId,
        long serviceId,
        String question
    ) {

        String sql = """
            INSERT INTO questions (
                user_id,
                service_id,
                question
            )
            SELECT ?, id, ?
            FROM services
            WHERE id = ?
            AND is_active = true
            """;

        return db.update(
            sql,
            userId,
            question,
            serviceId
        ) == 1;
    }

    public List<Map<String, Object>> getQuestions(
        Long userId
    ) {

        String sql = """
            SELECT
                q.id,
                s.name,
                q.question,
                q.answer,
                q.created_at::text AS created
            FROM questions q
            JOIN services s
                ON s.id = q.service_id
            """;

        String order = """
             ORDER BY
                (q.answer IS NULL) DESC,
                q.id DESC
            """;

        if (userId == null) {
            return db.queryForList(sql + order);
        }

        return db.queryForList(
            sql + " WHERE q.user_id = ? " + order,
            userId
        );
    }

    public boolean answerQuestion(
        long adminId,
        long questionId,
        String answer
    ) {

        String sql = """
            UPDATE questions
            SET answer = ?,
                answered_by = ?,
                answered_at = NOW()
            WHERE id = ?
            AND answer IS NULL
            """;

        return db.update(
            sql,
            answer,
            adminId,
            questionId
        ) == 1;
    }

    public boolean updateStock(
        long serviceId,
        int stock,
        int previous
    ) {

        String sql = """
            UPDATE services
            SET stock = ?
            WHERE id = ?
            AND stock = ?
            AND is_active = true
            """;

        return db.update(
            sql,
            stock,
            serviceId,
            previous
        ) == 1;
    }

    public long createService(
        String name,
        String description,
        BigDecimal price,
        int stock,
        int durationMinutes,
        String frequencyBand,
        String imageUrl
    ) {

        String sql = """
            INSERT INTO services (
                name,
                description,
                price,
                stock,
                duration_minutes,
                frequency_band,
                image_url,
                is_active
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, true)
            RETURNING id
            """;

        return db.queryForObject(
            sql,
            Long.class,
            name,
            description,
            price,
            stock,
            durationMinutes,
            frequencyBand,
            imageUrl
        );


    }
    
     public boolean deactivateService(
        long serviceId
    ) {

        String sql = """
            UPDATE services
            SET is_active = false
            WHERE id = ?
            AND is_active = true
            """;

        return db.update(
            sql,
            serviceId
        ) == 1;
    }

}