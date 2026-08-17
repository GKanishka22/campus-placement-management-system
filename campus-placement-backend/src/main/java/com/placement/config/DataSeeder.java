package com.placement.config;

import com.placement.entity.Role;
import com.placement.entity.User;
import com.placement.repository.RoleRepository;
import com.placement.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.admin.default-email}")
    private String defaultAdminEmail;

    @Value("${app.admin.default-password}")
    private String defaultAdminPassword;

    @Override
    @Transactional
    public void run(String... args) {
        Role studentRole = seedRole(Role.ROLE_STUDENT);
        Role adminRole = seedRole(Role.ROLE_ADMIN);
        seedDefaultAdmin(adminRole);
    }

    private Role seedRole(String name) {
        return roleRepository.findByName(name).orElseGet(() -> {
            Role role = new Role();
            role.setName(name);
            log.info("Seeding role: {}", name);
            return roleRepository.save(role);
        });
    }

    private void seedDefaultAdmin(Role adminRole) {
        if (userRepository.existsByEmail(defaultAdminEmail)) {
            return;
        }
        User admin = new User();
        admin.setEmail(defaultAdminEmail);
        admin.setPassword(passwordEncoder.encode(defaultAdminPassword));
        admin.setRole(adminRole);
        admin.setEnabled(true);
        userRepository.save(admin);
        log.info("Seeded default admin account: {}", defaultAdminEmail);
    }
}
