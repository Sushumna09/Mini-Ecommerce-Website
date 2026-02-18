#ifndef RESERVATION_HPP
#define RESERVATION_HPP

#include "MyString.hpp"

// Reservation entry for waiting list - used in LinkedList
struct Reservation {
    int bookId;
    MyString memberName;
    MyString memberId;

    Reservation(int bookId, const MyString& name, const MyString& id)
        : bookId(bookId), memberName(name), memberId(id) {}

    bool operator==(const Reservation& other) const {
        return bookId == other.bookId && memberId == other.memberId;
    }
};

#endif
