Rails.application.routes.draw do
  devise_for :users

  root "links#index"

  resources :links

  # rota para redirecionar pelo short_code
  get '/:short_code', to: "links#redirect_to_original", as: :short
end
