package com.ms.portfolio.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.ms.portfolio.model.Project;
import com.ms.portfolio.repository.ProjectRepository;

@Service
public class ProjectService {

    private final ProjectRepository repository;

    public ProjectService(ProjectRepository repository) {
        this.repository = repository;
    }

    public List<Project> getAllProjects() {
        return repository.findAll();
    }

    public Project saveProject(Project project) {
        return repository.save(project);
    }

    public Project updateProject(Long id, Project project) {
        project.setId(id);
        return repository.save(project);
    }

    public void deleteProject(Long id) {
        repository.deleteById(id);
    }
}
