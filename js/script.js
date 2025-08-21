// script.js - Sistema de Gerenciamento de Checklist

/**
 * 1. INICIALIZAÇÃO
 * Aguarda o carregamento completo do DOM antes de executar o código
 * Isso garante que todos os elementos HTML estejam disponíveis para manipulação
 */
document.addEventListener('DOMContentLoaded', function() {
    
    /**
     * 2. SISTEMA DE SALVAMENTO DE CHECKBOXES
     * Recupera e salva o estado dos checkboxes usando localStorage
     */
    const checkboxes = document.querySelectorAll('.checklist input[type="checkbox"]');
    
    checkboxes.forEach(checkbox => {
        // Cria um ID único baseado no texto do item para armazenamento
        const itemText = checkbox.parentElement.textContent.trim();
        const itemId = 'check-' + itemText.replace(/\s+/g, '-').toLowerCase();
        
        // Recupera o estado salvo do localStorage ao carregar a página
        const savedState = localStorage.getItem(itemId);
        if (savedState === 'true') {
            checkbox.checked = true;
            checkbox.parentElement.classList.add('completed');
        }
        
        // Salva o estado quando o checkbox é alterado
        checkbox.addEventListener('change', function() {
            localStorage.setItem(itemId, checkbox.checked);
            
            // Adiciona/remove visualmente a classe de concluído
            if (checkbox.checked) {
                checkbox.parentElement.classList.add('completed');
            } else {
                checkbox.parentElement.classList.remove('completed');
            }
        });
    });
    
    /**
     * 3. SCROLL SUAVE PARA LINKS INTERNOS
     * Faz a página rolar suavemente até a seção alvo quando clica em um link interno
     */
    document.querySelectorAll('.protocol-nav a, a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault(); // Impede o comportamento padrão de pular abruptamente
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return; // Ignora links vazios
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Calcula a posição considerando a altura do cabeçalho
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                // Executa o scroll animado
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth' // Animação suave
                });
            }
        });
    });
    
    /**
     * 4. DESTACAR LINK DE NAVEGAÇÃO ATUAL
     * Adiciona classe 'active' ao link correspondente à seção visível na tela
     */
    const sections = document.querySelectorAll('.protocol-section');
    const navLinks = document.querySelectorAll('.protocol-nav a');
    
    // Usa debounce para melhorar performance (evita execução excessiva durante scroll)
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            let current = '';
            
            // Verifica qual seção está atualmente visível
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                
                if (window.scrollY >= (sectionTop - 100)) {
                    current = section.getAttribute('id');
                }
            });
            
            // Atualiza a classe 'active' nos links de navegação
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        }, 50); // Espera 50ms após parar de scrollar para executar
    });
    
    /**
     * 5. BOTÃO PARA LIMPAR TODAS AS MARCAÇÕES
     * Adiciona funcionalidade para resetar todos os checkboxes
     */
    function addClearButton() {
        const clearBtn = document.createElement('button');
        clearBtn.id = 'clear-all';
        clearBtn.textContent = 'Limpar Tudo';
        
        // Adiciona o evento de clique
        clearBtn.addEventListener('click', function() {
            // Pede confirmação antes de limpar tudo
            if (confirm('Tem certeza que deseja limpar todas as marcações?')) {
                checkboxes.forEach(checkbox => {
                    checkbox.checked = false;
                    const itemText = checkbox.parentElement.textContent.trim();
                    const itemId = 'check-' + itemText.replace(/\s+/g, '-').toLowerCase();
                    localStorage.setItem(itemId, 'false');
                    checkbox.parentElement.classList.remove('completed');
                });
            }
        });
        
        // Adiciona o botão à página (precisa de um local apropriado no HTML)
        document.querySelector('header').appendChild(clearBtn);
    }
    
    // Chama a função para adicionar o botão
    addClearButton();
});