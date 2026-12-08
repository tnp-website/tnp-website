terraform {
  required_version = ">= 1.6.0"

  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 5.30"
    }
  }
}

provider "cloudflare" {}

variable "account_id" {
  type        = string
  description = "Cloudflare Account ID"
}

resource "cloudflare_d1_database" "tnp_db" {
  account_id = var.account_id
  name       = "tnp-db"
}

resource "cloudflare_workers_kv_namespace" "instagram_stats" {
  account_id = var.account_id
  title      = "INSTAGRAM_STATS"
}
