package com.ms.portfolio.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.ms.portfolio.model.Project;

public interface ProjectRepository extends JpaRepository<Project, Long> {
}
