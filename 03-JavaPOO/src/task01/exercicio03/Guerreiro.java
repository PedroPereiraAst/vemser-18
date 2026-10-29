package task01.exercicio03;

public class Guerreiro extends Personagem{
    private int armadura;

    public Guerreiro(String nome, int vida, double nivel, int armadura) {
        super(nome, vida, nivel);
        this.armadura = armadura;
    }
}
