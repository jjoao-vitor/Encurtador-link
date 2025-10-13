class LinksController < ApplicationController
  before_action :authenticate_user!            
  before_action :set_link, only: %i[show edit update destroy]

  def index
    @links = current_user.links.order(created_at: :desc)
  end

  def show
  end

  def new
    @link = current_user.links.new
  end

  def create
    @link = current_user.links.new(link_params)
    @link.short_code = generate_short_code if @link.short_code.blank?

    if @link.save
      redirect_to links_path, notice: "Link criado com sucesso!"
    else
      render :new, status: :unprocessable_entity
    end
  end

  def edit
  end

  def update
    if @link.update(link_params)
      redirect_to links_path, notice: "Link atualizado com sucesso!"
    else
      render :edit, status: :unprocessable_entity
    end
  end

  def destroy
    @link.destroy
    redirect_to links_path, notice: "Link excluído com sucesso!"
  end

  def redirect_to_original
    link = Link.find_by(short_code: params[:short_code])
    if link
      redirect_to link.original_url, allow_other_host: true
    else
      redirect_to root_path, alert: "Link não encontrado"
    end
  end

  private

  def set_link
    @link = current_user.links.find(params[:id])
  rescue ActiveRecord::RecordNotFound
    redirect_to links_path, alert: "Link não encontrado ou não autorizado"
  end

  def link_params
    params.require(:link).permit(:original_url, :short_code)
  end

  def generate_short_code
    loop do
      code = SecureRandom.alphanumeric(6)
      break code unless Link.exists?(short_code: code)
    end
  end
end
