package com.ms.portfolio.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.ms.portfolio.model.Skill;

public interface SkillRepository extends JpaRepository<Skill, Long> {
}
