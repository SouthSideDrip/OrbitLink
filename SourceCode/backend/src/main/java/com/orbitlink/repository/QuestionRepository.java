package com.orbitlink.repository;

import com.orbitlink.entity.QuestionEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface QuestionRepository
        extends JpaRepository<QuestionEntity, Long> {

        List<QuestionEntity> findByUserId(Long userId);
        List<QuestionEntity> findByServiceId(Long serviceId);
        List<QuestionEntity> findByAnswerIsNull();
        List<QuestionEntity> findByAnswerIsNotNull();
        long countByAnswerIsNull();



}