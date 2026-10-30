package task01.exercicio03;

public class Mago extends Personagem {
    private int mana;

    public Mago(String nome, int vida, double nivel, int mana) {
        super(nome, vida, nivel);
        this.mana = mana;
    }

    public int getMana() {
        return mana;
    }

    @Override
    public int atacar(int dano) {
        if (mana >= 10) {
            mana -= 10;
            return super.atacar(dano);
        } else {
            System.out.println("Mana insuficiente!");
            return 0;
        }
    }
}
