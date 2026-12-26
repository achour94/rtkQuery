package com.example.runningclub.run.repository;

import com.example.runningclub.run.entity.RunEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface RunRepository extends JpaRepository<RunEntity, UUID> {
}
