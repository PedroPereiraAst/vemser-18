package task01.exercicio03;

import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Personagem> equipe = new ArrayList<>();
        equipe.add(new Guerreiro("Thorin", 120, 5.0, 15));
        equipe.add(new Mago("Gandalf", 80, 5.0, 10));
        equipe.add(new Arqueiro("Legolas", 90, 5.0));

        Personagem alvo = new Personagem("Monstro", 100, 1.0);

        for (Personagem p : equipe) {
            int dano = p.atacar(20);
            alvo.receberDano(dano);

            if (p instanceof Guerreiro g) {
                System.out.println(g.getNome() + ": causou " + dano + " de dano | Armadura: " + g.getArmadura() + " | Vida do alvo: " + alvo.getVida());
            } else if (p instanceof Mago m) {
                System.out.println(m.getNome() + ": causou " + dano + " de dano | Mana: " + m.getMana() + " | Vida do alvo: " + alvo.getVida());
            } else {
                System.out.println(p.getNome() + ": causou " + dano + " de dano | Vida final do alvo: " + alvo.getVida());
            }
        }
    }
}
