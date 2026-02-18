#ifndef ARRAY_HPP
#define ARRAY_HPP

#include <cstddef>
#include <stdexcept>

// Dynamic Array - DSA: resizable array for catalog
template <typename T>
class Array {
public:
    Array();
    explicit Array(size_t capacity);
    ~Array();
    void pushBack(const T& item);
    void popBack();
    T& at(size_t index);
    const T& at(size_t index) const;
    T& operator[](size_t index);
    const T& operator[](size_t index) const;
    size_t size() const;
    size_t capacity() const;
    bool empty() const;
    void clear();
    int find(const T& item) const;  // returns index or -1

private:
    T* data_;
    size_t size_;
    size_t capacity_;
    void resize();
};

#include "Array.tpp"

#endif
