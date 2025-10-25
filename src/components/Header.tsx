// ARQUIVO COMPLETO E CORRIGIDO: Header.tsx (COM MENU LATERAL)

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Search, User, Menu, X } from "lucide-react";

const Header = () => {
  const [cartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  // Efeito para bloquear o scroll da página quando o menu está aberto
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [menuOpen]);

  return (
    <>
      {/* Banner de frete grátis */}
      <div className="bg-gradient-hero text-primary-foreground py-2 text-center text-sm font-medium">
        🎉 FRETE GRÁTIS PARA TODO BRASIL
      </div>

      {/* Header principal */}
      <header className="bg-primary text-primary-foreground sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a href="/" className="flex items-center gap-2">
              <ShoppingCart className="w-8 h-8" />
              <div className="flex flex-col leading-none">
                <span className="text-xl font-bold">VAREJO</span>
                <span className="text-lg font-bold">SHOP</span>
              </div>
            </a>

            {/* Navegação desktop */}
            <nav className="hidden md:flex items-center gap-6">
              <a href="#produto" className="hover:opacity-80 transition-opacity">Produtos da Loja</a>
              <a href="#rastrear" className="hover:opacity-80 transition-opacity">Rastrear Pedidos</a>
              <a href="#sobre" className="hover:opacity-80 transition-opacity">Sobre Nós</a>
              <a href="#contato" className="hover:opacity-80 transition-opacity">Contatos</a>
            </nav>

            {/* Ações */}
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="hidden md:flex text-primary-foreground hover:bg-primary-foreground/10"><Search className="w-5 h-5" /></Button>
              <Button variant="ghost" size="icon" className="hidden md:flex text-primary-foreground hover:bg-primary-foreground/10"><User className="w-5 h-5" /></Button>
              <Button variant="ghost" size="icon" className="relative text-primary-foreground hover:bg-primary-foreground/10">
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-success text-success-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">{cartCount}</span>
                )}
              </Button>

              {/* Botão de Menu Mobile */}
              <Button 
                variant="ghost" 
                size="icon" 
                className="md:hidden text-primary-foreground hover:bg-primary-foreground/10"
                onClick={() => setMenuOpen(true)}
                aria-label="Abrir menu"
              >
                  <Menu className="w-6 h-6" />
              </Button>
            </div>
          </div>
        </div>
      </header>
        
      {/* ================================================================ */}
      {/* ======================= INÍCIO DA ALTERAÇÃO ====================== */}
      {/* ================================================================ */}
      
      {/* Menu mobile (agora um drawer lateral) */}
      {menuOpen && (
        <div className="fixed inset-0 z-[998]">
          {/* 1. Fundo escuro (Overlay) */}
          <div 
            className="absolute inset-0 bg-black/60 animate-fade-in"
            onClick={() => setMenuOpen(false)}
          ></div>

          {/* 2. Conteúdo do Menu (Drawer) */}
          <nav className="fixed top-0 right-0 h-full w-4/5 max-w-xs bg-primary text-primary-foreground flex flex-col p-6 shadow-xl animate-slide-in-from-right">
            {/* Botão de Fechar */}
            <button 
              className="self-end mb-8" 
              onClick={() => setMenuOpen(false)}
              aria-label="Fechar menu"
            >
              <X className="w-8 h-8" /> 
            </button>

            {/* Links */}
            <div className="flex flex-col items-start gap-6">
              <a href="#produto" className="text-xl font-bold" onClick={() => setMenuOpen(false)}>Produtos da Loja</a>
              <a href="#rastrear" className="text-xl font-bold" onClick={() => setMenuOpen(false)}>Rastrear Pedidos</a>
              <a href="#sobre" className="text-xl font-bold" onClick={() => setMenuOpen(false)}>Sobre Nós</a>
              <a href="#contato" className="text-xl font-bold" onClick={() => setMenuOpen(false)}>Contatos</a>
            </div>
          </nav>
        </div>
      )}
      
      {/* ================================================================ */}
      {/* ======================== FIM DA ALTERAÇÃO ======================== */}
      {/* ================================================================ */}
    </>
  );
};

export default Header;