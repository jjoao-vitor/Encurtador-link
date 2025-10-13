class Link < ApplicationRecord
  belongs_to :user

  before_create :generate_short_code

  validates :original_url, presence: true, format: URI::regexp(%w[http https])
  validates :short_code, uniqueness: true

  private

  def generate_short_code
    begin
      self.short_code = SecureRandom.alphanumeric(6)
    end while Link.exists?(short_code: self.short_code)
  end
end
