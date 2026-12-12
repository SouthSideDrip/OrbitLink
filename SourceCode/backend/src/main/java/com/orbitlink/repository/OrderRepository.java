package com.orbitlink.repository;

import com.orbitlink.entity.OrderEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OrderRepository
        extends JpaRepository<OrderEntity, Long> {

                
            List<OrderEntity>findByUserId(Long userId);
            List<OrderEntity> findByUserIdOrderByPurchaseDateDesc(Long userId);
            long countByUserId (Long userId);
}