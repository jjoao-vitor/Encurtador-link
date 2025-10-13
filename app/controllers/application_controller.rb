# app/controllers/application_controller.rb
class ApplicationController < ActionController::Base
  # Se estiver usando Devise, garante que o usuário esteja logado
  # antes de acessar qualquer página. Comente se quiser liberar algumas páginas.
  before_action :authenticate_user!

  # Permite que métodos definidos aqui sejam usados nas views
  helper_method :current_time

  # Exemplo de método auxiliar: retorna a hora atual
  def current_time
    Time.current
  end

  # Configura mensagens flash para funcionar em JSON ou HTML
  add_flash_types :success, :error, :info

  # Tratamento global de erros comuns
  rescue_from ActiveRecord::RecordNotFound, with: :not_found
  rescue_from ActionController::RoutingError, with: :not_found

  private

  # Método chamado quando registro não é encontrado
  def not_found
    flash[:alert] = "Página ou registro não encontrado."
    redirect_to root_path
  end
end
