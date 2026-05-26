class Main{
    int count = 0;
    public synchronized void increment(){///// add synchronized to remove race condition
        count++;
    }
    
    public static void main(String args[]) throws InterruptedException{/// add InterruptedException for join since join also have throws InterruptedException
        Main m = new Main();
        Thread t1 = new Thread(() -> {
            for (int i = 0; i < 1000; i++) {
                m.increment();
            }
        });

        Thread t2 = new Thread(() -> {
            for (int i = 0; i < 1000; i++) {
                m.increment();
            }
        });
        
        t1.start();
        t2.start();
        
        t1.join();///// make main thread to wait until t1 is complete
        t2.join();//// same for the t2 otherwise race cond. after sync also
        
        System.out.println(m.count);
    }
}