package task01.exercicio03;

public class Guerreiro extends Personagem {
    private int armadura;

    public Guerreiro(String nome, int vida, double nivel, int armadura) {
        super(nome, vida, nivel);
        this.armadura = armadura;
    }

    public int getArmadura() {
        return armadura;
    }

    @Override
    public int receberDano(int dano) {
        if (dano > armadura){
            int danoEfetivo = dano -armadura;
            return super.receberDano(danoEfetivo);
        }else {
            System.out.println("A armadura segurou o dano!");
            return 0;
        }
    }
}
