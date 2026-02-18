#include "../include/Library.hpp"
#include <iostream>

Library::Library() : nextBookId_(1) {}

void Library::addBook(const MyString& title, const MyString& author, int copies) {
    Book b(nextBookId_++, title.trim(), author.trim(), copies);
    catalog_.pushBack(b);
    std::cout << "Added book: " << b.title << " by " << b.author << " (ID: " << b.id << ", copies: " << copies << ")\n";
}

bool Library::removeBook(int bookId) {
    for (size_t i = 0; i < catalog_.size(); ++i) {
        if (catalog_[i].id == bookId) {
            for (size_t j = i; j + 1 < catalog_.size(); ++j)
                catalog_[j] = catalog_[j + 1];
            catalog_.popBack();
            return true;
        }
    }
    return false;
}

void Library::listAllBooks() const {
    if (catalog_.empty()) {
        std::cout << "No books in catalog.\n";
        return;
    }
    std::cout << "--- Catalog ---\n";
    for (size_t i = 0; i < catalog_.size(); ++i) {
        const Book& b = catalog_[i];
        std::cout << "  [" << b.id << "] " << b.title << " by " << b.author
                  << " | Available: " << b.availableCopies << "/" << b.totalCopies << "\n";
    }
}

void Library::searchBooks(const MyString& query) const {
    MyString q = query.trim();
    std::cout << "Search results for \"" << q << "\":\n";
    bool found = false;
    for (size_t i = 0; i < catalog_.size(); ++i) {
        if (catalog_[i].matchesSearch(q)) {
            const Book& b = catalog_[i];
            std::cout << "  [" << b.id << "] " << b.title << " by " << b.author
                      << " | " << b.availableCopies << "/" << b.totalCopies << " available\n";
            found = true;
        }
    }
    if (!found) std::cout << "  No matching books.\n";
}

Book* Library::findBookById(int bookId) {
    for (size_t i = 0; i < catalog_.size(); ++i)
        if (catalog_[i].id == bookId) return &catalog_[i];
    return nullptr;
}

const Book* Library::findBookById(int bookId) const {
    for (size_t i = 0; i < catalog_.size(); ++i)
        if (catalog_[i].id == bookId) return &catalog_[i];
    return nullptr;
}

bool Library::borrowBook(int bookId, const MyString& memberName, const MyString& memberId) {
    Book* b = findBookById(bookId);
    if (!b) {
        std::cout << "Book ID " << bookId << " not found.\n";
        return false;
    }
    if (b->availableCopies > 0) {
        --b->availableCopies;
        std::cout << "Borrowed: " << b->title << " by " << memberName << ".\n";
        return true;
    }
    std::cout << "No copies available. Use Reserve to join waiting list.\n";
    return false;
}

bool Library::returnBook(int bookId) {
    Book* b = findBookById(bookId);
    if (!b) {
        std::cout << "Book ID " << bookId << " not found.\n";
        return false;
    }
    if (b->availableCopies < b->totalCopies) {
        ++b->availableCopies;
        std::cout << "Returned: " << b->title << ".\n";
        processWaitingList(bookId);
        return true;
    }
    std::cout << "All copies already in library.\n";
    return false;
}

void Library::reserveBook(int bookId, const MyString& memberName, const MyString& memberId) {
    const Book* b = findBookById(bookId);
    if (!b) {
        std::cout << "Book ID " << bookId << " not found.\n";
        return;
    }
    Reservation r(bookId, memberName.trim(), memberId.trim());
    queue_.pushBack(r);  // DSA: LinkedList used as FIFO queue
    std::cout << "Reservation added for " << memberName << " (Book ID: " << bookId << "). You are in the waiting list.\n";
}

void Library::processWaitingList(int bookId) {
    // When a copy is returned, if someone is waiting for this book, notify / auto-assign (simplified: just leave in queue; can pop and assign in extended version)
    (void)bookId;
}

void Library::showReservations(int bookId) const {
    std::cout << "Reservations for Book ID " << bookId << ":\n";
    size_t count = 0;
    for (auto* node = queue_.getHead(); node; node = node->next) {
        if (node->data.bookId == bookId) {
            std::cout << "  - " << node->data.memberName << " (" << node->data.memberId << ")\n";
            ++count;
        }
    }
    if (count == 0) std::cout << "  None.\n";
}

void Library::showAllReservations() const {
    if (queue_.empty()) {
        std::cout << "No reservations.\n";
        return;
    }
    std::cout << "--- All reservations (waiting list) ---\n";
    size_t pos = 1;
    for (auto* node = queue_.getHead(); node; node = node->next, ++pos) {
        std::cout << "  " << pos << ". Book ID " << node->data.bookId
                  << " - " << node->data.memberName << " (" << node->data.memberId << ")\n";
    }
}
