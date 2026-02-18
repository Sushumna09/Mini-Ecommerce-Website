#ifndef LINKED_LIST_HPP
#define LINKED_LIST_HPP

#include <cstddef>
#include <stdexcept>

// Singly Linked List - DSA: queue for reservation waiting list
template <typename T>
class LinkedList {
public:
    struct Node {
        T data;
        Node* next;
        Node(const T& d) : data(d), next(nullptr) {}
    };

    LinkedList();
    ~LinkedList();
    LinkedList(const LinkedList&) = delete;
    LinkedList& operator=(const LinkedList&) = delete;

    void pushBack(const T& item);
    void pushFront(const T& item);
    T popFront();
    bool remove(const T& item);
    bool empty() const;
    size_t size() const;
    T& front();
    const T& front() const;
    Node* getHead() { return head_; }
    const Node* getHead() const { return head_; }

    // For iteration
    Node* begin() { return head_; }
    const Node* begin() const { return head_; }
    Node* end() { return nullptr; }
    const Node* end() const { return nullptr; }

private:
    Node* head_;
    Node* tail_;
    size_t size_;
};

#include "LinkedList.tpp"

#endif
