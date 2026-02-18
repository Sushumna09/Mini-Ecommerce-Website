#ifndef ARRAY_TPP
#define ARRAY_TPP

template <typename T>
Array<T>::Array() : data_(nullptr), size_(0), capacity_(4) {
    data_ = new T[capacity_];
}

template <typename T>
Array<T>::Array(size_t capacity) : data_(nullptr), size_(0), capacity_(capacity > 0 ? capacity : 4) {
    data_ = new T[capacity_];
}

template <typename T>
Array<T>::~Array() {
    delete[] data_;
}

template <typename T>
void Array<T>::pushBack(const T& item) {
    if (size_ >= capacity_) resize();
    data_[size_++] = item;
}

template <typename T>
void Array<T>::popBack() {
    if (size_ > 0) --size_;
}

template <typename T>
T& Array<T>::at(size_t index) {
    if (index >= size_) throw std::out_of_range("Array index out of range");
    return data_[index];
}

template <typename T>
const T& Array<T>::at(size_t index) const {
    if (index >= size_) throw std::out_of_range("Array index out of range");
    return data_[index];
}

template <typename T>
T& Array<T>::operator[](size_t index) {
    return data_[index];
}

template <typename T>
const T& Array<T>::operator[](size_t index) const {
    return data_[index];
}

template <typename T>
size_t Array<T>::size() const { return size_; }

template <typename T>
size_t Array<T>::capacity() const { return capacity_; }

template <typename T>
bool Array<T>::empty() const { return size_ == 0; }

template <typename T>
void Array<T>::clear() { size_ = 0; }

template <typename T>
int Array<T>::find(const T& item) const {
    for (size_t i = 0; i < size_; ++i)
        if (data_[i] == item) return static_cast<int>(i);
    return -1;
}

template <typename T>
void Array<T>::resize() {
    capacity_ *= 2;
    T* newData = new T[capacity_];
    for (size_t i = 0; i < size_; ++i) newData[i] = data_[i];
    delete[] data_;
    data_ = newData;
}

#endif
