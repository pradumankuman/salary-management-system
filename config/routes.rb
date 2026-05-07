Rails.application.routes.draw do
  root "home#index"

  namespace :api do
    namespace :v1 do
      resources :employees

      get "insights/country", to: "insights#country_stats"
      get "insights/job", to: "insights#job_stats"
      get "insights/metrics", to: "insights#metrics"
    end
  end

  get "*path", to: "home#index"
end
