package datastructures;

public class Queue<T>
{
    private class Node
    {
        T data;
        Node next;
        Node(T data)
        {
            this.data = data;
        }
    }

    private Node front, rear;

    public void enqueue(T data)
    {
        Node newNode = new Node(data);
        if (rear == null) front = rear = newNode;
        else
        {
            rear.next = newNode;
            rear = newNode;
        }
    }

    public boolean isEmpty()
    {
        return front == null;
    }

    public void display()
    {
        Node current = front;
        while (current != null)
        {
            System.out.println(current.data);
            current = current.next;
        }
    }
}
