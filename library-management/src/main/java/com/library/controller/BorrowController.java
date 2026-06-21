package com.library.controller;
import com.library.model.BorrowedBook;
import com.library.service.BorrowService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/borrow")
@CrossOrigin(origins = "http://localhost:3000")

public class BorrowController {
    @Autowired
    private BorrowService borrowService;

    @PostMapping // Borrow a book
    public BorrowedBook borrowBook(@RequestParam Long userId,
                                   @RequestParam Long bookId,
                                   @RequestParam int qty) {
        return borrowService.borrowBook(userId, bookId, qty);
    }

    @GetMapping // Get all borrowed
    public List<BorrowedBook> getAllBorrowed() {
        return borrowService.getAllBorrowed();
    }

    @GetMapping("/invoice") // Generate invoice
    public String generateInvoice() {
        return borrowService.generateInvoice();
    }
}
