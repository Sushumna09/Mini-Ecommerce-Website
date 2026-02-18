#ifndef LIBRARY_HPP
#define LIBRARY_HPP

#include "Array.hpp"
#include "Book.hpp"
#include "LinkedList.hpp"
#include "Reservation.hpp"
#include "MyString.hpp"

// Library Management - real-life app using Array (catalog), Strings (search), LinkedList (waiting queue)
class Library {
public:
    Library();
    void addBook(const MyString& title, const MyString& author, int copies = 1);
    bool removeBook(int bookId);
    void listAllBooks() const;
    void searchBooks(const MyString& query) const;
    bool borrowBook(int bookId, const MyString& memberName, const MyString& memberId);
    bool returnBook(int bookId);
    void reserveBook(int bookId, const MyString& memberName, const MyString& memberId);
    void showReservations(int bookId) const;
    void showAllReservations() const;
    int getNextBookId() const { return nextBookId_; }

private:
    Array<Book> catalog_;           // DSA: Dynamic Array for book catalog
    LinkedList<Reservation> queue_; // DSA: Linked List for reservation waiting queue
    int nextBookId_;

    Book* findBookById(int bookId);
    const Book* findBookById(int bookId) const;
    void processWaitingList(int bookId);
};

#endif
