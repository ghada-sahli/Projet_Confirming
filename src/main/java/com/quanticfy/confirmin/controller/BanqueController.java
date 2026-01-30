package com.quanticfy.confirmin.controller;

import com.quanticfy.confirmin.entity.Banque;
import com.quanticfy.confirmin.repository.BanqueRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/banques")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")
public class BanqueController {

    private final BanqueRepository banqueRepository;

    @GetMapping
    public ResponseEntity<List<Banque>> getAllBanques() {
        return ResponseEntity.ok(banqueRepository.findAll());
    }
}