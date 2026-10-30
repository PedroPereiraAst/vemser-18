package task01.exercicio03;

public class Arqueiro extends Personagem {

    public Arqueiro(String nome, int vida, double nivel) {
        super(nome, vida, nivel);
    }

    @Override
    public int atacar(int dano) {
        if (Math.random() > 0.7) {
            System.out.println("Acerto Critico!");
            return super.atacar(dano * 2);
        } else {
            return super.atacar(dano);
        }
    }
}
