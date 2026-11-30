/**
 * @summary
 * Defines Main Navigation settings.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

// Shared navigation registry of the main application
// shell. Both the sidebar and the breadcrumb consume
// this constant so labels and hrefs never drift.
export interface MainNavigationItem {
  label: string
  href: string
}

// A collapsible sidebar group holding navigation items.
export interface MainNavigationGroup {
  label: string
  items: MainNavigationItem[]
}

// The navigation groups of the main shell, ordered as
// they appear in the sidebar.
export const MAIN_NAVIGATION: MainNavigationGroup[] = [
  {
    label: "Carteiras",
    items: [
      { label: "Carteiras", href: "/portfolio" },
      { label: "Posições", href: "/position" },
      { label: "Aplicações", href: "/application" },
      { label: "Resgates", href: "/withdrawal" },
      { label: "Relatórios", href: "/statement" },
    ],
  },
  {
    label: "Performances",
    items: [
      { label: "Carteiras", href: "/portfolio-performance" },
      { label: "Fundos", href: "/position-performance" },
    ],
  },
  {
    label: "Referências",
    items: [
      { label: "Índices", href: "/benchmark" },
      { label: "Normas", href: "/norm" },
      {
        label: "Histórico de índices",
        href: "/benchmark-history",
      },
    ],
  },
  {
    label: "Instituições bancárias",
    items: [
      { label: "Bancos", href: "/bank" },
      { label: "Contas bancárias", href: "/bank-account" },
      { label: "Contas correntes", href: "/checking-account" },
    ],
  },
  {
    label: "Fundos de investimento",
    items: [
      { label: "Fundos credenciados", href: "/fund" },
      { label: "Categorias", href: "/category" },
      { label: "Registros de cotas", href: "/quota" },
    ],
  },
  {
    label: "Administração",
    items: [
      { label: "Usuários", href: "/user" },
      { label: "Atividades do sistema", href: "/audit-log" },
    ],
  },
]
