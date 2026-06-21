package com.library.service;

import com.library.exception.ResourceNotFoundException;
import com.library.model.Book;
import com.library.model.BorrowedBook;
import com.library.model.User;
import com.library.repository.BookRepository;
import com.library.repository.BorrowedBookRepository;
import com.library.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.FileWriter;
import java.util.List;

@Service
public class BorrowService {

    @Autowired private BorrowedBookRepository borrowedRepo; //Save borrowing record
    @Autowired private UserRepository userRepo; //Find borrowing user
    @Autowired private BookRepository bookRepo; //Find & update book

    // Borrow logic
    public BorrowedBook borrowBook(Long userId, Long bookId, int qty) {

        User user = userRepo.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Book book = bookRepo.findById(bookId)
                .orElseThrow(() -> new ResourceNotFoundException("Book not found"));

        if (book.getQuantity() < qty)
            throw new RuntimeException("Not enough stock");

        // reduce stock
        book.setQuantity(book.getQuantity() - qty);
        bookRepo.save(book);

        BorrowedBook borrowed = new BorrowedBook();
        borrowed.setUser(user);
        borrowed.setBook(book);
        borrowed.setBorrowedQuantity(qty);

        return borrowedRepo.save(borrowed);
    }

    // List all borrowed
    public List<BorrowedBook> getAllBorrowed() {
        return borrowedRepo.findAll();
    }

    // Generate invoice txt
    public String generateInvoice() {
        try {
            FileWriter writer = new FileWriter("invoice.txt");
            writer.write("Borrowed Books Invoice\n\n");

            for (BorrowedBook b : borrowedRepo.findAll()) {
                writer.write("User: " + b.getUser().getName() +
                        " | Book: " + b.getBook().getTitle() +
                        " | Qty: " + b.getBorrowedQuantity() + "\n");
            }
            writer.close();
            return "Invoice Generated!";
        } catch (Exception e) {
            return "Error generating invoice";
        }
    }
}

