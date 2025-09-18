var spec =
{
  "swagger": "2.0",
  "info": {
    "description": "MedNeuro CMS API documentation in Swagger 2.0 format. Covers Authentication, Posts, Tags, Media, Settings, Views/Analytics, Users, Dashboard, Search, and Expert endpoints.",
    "version": "1.0.0",
    "title": "MedNeuro CMS API",
    "termsOfService": "https://medneuro.example.com/terms",
    "contact": {
      "email": "tech@medneuro.com"
    },
    "license": {
      "name": "Proprietary",
      "url": "https://medneuro.example.com/license"
    }
  },
  "host": "api.medneuro.example.com",
  "basePath": "/api",
  "schemes": [
    "https"
  ],
  "consumes": [
    "application/json"
  ],
  "produces": [
    "application/json"
  ],
  "tags": [
    {
      "name": "auth",
      "description": "Authentication & Authorization"
    },
    {
      "name": "posts",
      "description": "Posts/Articles content management"
    },
    {
      "name": "categories",
      "description": "Categories for pages/posts"
    },
    {
      "name": "tags",
      "description": "Tag management"
    },
    {
      "name": "media",
      "description": "Media management"
    },
    {
      "name": "settings",
      "description": "System settings"
    },
    {
      "name": "views",
      "description": "Views & analytics tracking"
    },
    {
      "name": "users",
      "description": "User management"
    },
    {
      "name": "dashboard",
      "description": "Dashboard & analytics"
    },
    {
      "name": "search",
      "description": "Search across resources"
    },
    {
      "name": "contacts",
      "description": "Contact forms & lead tracking"
    },
    {
      "name": "experts",
      "description": "Expert management"
    }
  ],
  "securityDefinitions": {
    "BearerAuth": {
      "type": "apiKey",
      "name": "Authorization",
      "in": "header",
      "description": "JWT Bearer token. Example: 'Bearer {token}'"
    }
  },
  "paths": {
    "/auth/login": {
      "post": {
        "tags": [
          "auth"
        ],
        "summary": "Đăng nhập",
        "parameters": [
          {
            "in": "body",
            "name": "body",
            "required": true,
            "schema": {
              "type": "object",
              "required": [
                "email",
                "password"
              ],
              "properties": {
                "email": {
                  "type": "string"
                },
                "password": {
                  "type": "string"
                }
              }
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Login success",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          },
          "400": {
            "description": "Bad Request",
            "schema": {
              "$ref": "#/definitions/ErrorEnvelope"
            }
          },
          "401": {
            "description": "Unauthorized",
            "schema": {
              "$ref": "#/definitions/ErrorEnvelope"
            }
          }
        }
      }
    },
    "/auth/refresh": {
      "post": {
        "tags": [
          "auth"
        ],
        "summary": "Làm mới token",
        "parameters": [
          {
            "in": "body",
            "name": "body",
            "required": true,
            "schema": {
              "type": "object",
              "required": [
                "refreshToken"
              ],
              "properties": {
                "refreshToken": {
                  "type": "string"
                }
              }
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Token refreshed",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      }
    },
    "/auth/logout": {
      "post": {
        "tags": [
          "auth"
        ],
        "summary": "Đăng xuất",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "responses": {
          "200": {
            "description": "Logged out",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      }
    },
    "/auth/forgot-password": {
      "post": {
        "tags": [
          "auth"
        ],
        "summary": "Quên mật khẩu",
        "parameters": [
          {
            "in": "body",
            "name": "body",
            "required": true,
            "schema": {
              "type": "object",
              "required": [
                "email"
              ],
              "properties": {
                "email": {
                  "type": "string"
                }
              }
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Email sent if exists",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      }
    },
    "/auth/reset-password": {
      "post": {
        "tags": [
          "auth"
        ],
        "summary": "Đặt lại mật khẩu",
        "parameters": [
          {
            "in": "body",
            "name": "body",
            "required": true,
            "schema": {
              "type": "object",
              "required": [
                "token",
                "newPassword"
              ],
              "properties": {
                "token": {
                  "type": "string"
                },
                "newPassword": {
                  "type": "string"
                }
              }
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Password reset",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      }
    },
    "/posts": {
      "get": {
        "tags": [
          "posts"
        ],
        "summary": "Lấy danh sách bài viết",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "page",
            "in": "query",
            "type": "integer"
          },
          {
            "name": "limit",
            "in": "query",
            "type": "integer"
          },
          {
            "name": "category",
            "in": "query",
            "type": "string"
          },
          {
            "name": "status",
            "in": "query",
            "type": "string",
            "enum": [
              "draft",
              "published",
              "archived",
              "pending",
              "rejected"
            ]
          }
        ],
        "responses": {
          "200": {
            "description": "List posts",
            "schema": {
              "type": "object",
              "properties": {
                "success": {
                  "type": "boolean"
                },
                "data": {
                  "type": "object",
                  "properties": {
                    "items": {
                      "type": "array",
                      "items": {
                        "$ref": "#/definitions/Post"
                      }
                    },
                    "pagination": {
                      "$ref": "#/definitions/PaginationMeta"
                    }
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "posts"
        ],
        "summary": "Tạo bài viết mới",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "in": "body",
            "name": "body",
            "required": true,
            "schema": {
              "$ref": "#/definitions/Post"
            }
          }
        ],
        "responses": {
          "201": {
            "description": "Created",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      }
    },
    "/posts/{postId}": {
      "put": {
        "tags": [
          "posts"
        ],
        "summary": "Cập nhật bài viết",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "postId",
            "in": "path",
            "required": true,
            "type": "string"
          },
          {
            "in": "body",
            "name": "body",
            "required": true,
            "schema": {
              "$ref": "#/definitions/Post"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Updated",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      },
      "delete": {
        "tags": [
          "posts"
        ],
        "summary": "Xóa bài viết",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "postId",
            "in": "path",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Deleted",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      }
    },
    "/posts/by-category/{categoryId}": {
      "get": {
        "tags": [
          "posts"
        ],
        "summary": "Lấy danh sách bài viết theo category",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "categoryId",
            "in": "path",
            "required": true,
            "type": "string",
            "description": "ID của category"
          },
          {
            "name": "page",
            "in": "query",
            "type": "integer"
          },
          {
            "name": "limit",
            "in": "query",
            "type": "integer"
          }
        ],
        "responses": {
          "200": {
            "description": "List posts by category",
            "schema": {
              "type": "object",
              "properties": {
                "success": {
                  "type": "boolean"
                },
                "data": {
                  "type": "object",
                  "properties": {
                    "items": {
                      "type": "array",
                      "items": {
                        "$ref": "#/definitions/Post"
                      }
                    },
                    "pagination": {
                      "$ref": "#/definitions/PaginationMeta"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/posts/by-expert/{expertId}": {
      "get": {
        "tags": [
          "posts"
        ],
        "summary": "Lấy danh sách bài viết theo expert",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "expertId",
            "in": "path",
            "required": true,
            "type": "string",
            "description": "ID của expert"
          },
          {
            "name": "page",
            "in": "query",
            "type": "integer"
          },
          {
            "name": "limit",
            "in": "query",
            "type": "integer"
          }
        ],
        "responses": {
          "200": {
            "description": "List posts by expert",
            "schema": {
              "type": "object",
              "properties": {
                "success": {
                  "type": "boolean"
                },
                "data": {
                  "type": "object",
                  "properties": {
                    "items": {
                      "type": "array",
                      "items": {
                        "$ref": "#/definitions/Post"
                      }
                    },
                    "pagination": {
                      "$ref": "#/definitions/PaginationMeta"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/posts/by-tag/{tagId}": {
      "get": {
        "tags": [
          "posts"
        ],
        "summary": "Lấy danh sách bài viết theo tag",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "tagId",
            "in": "path",
            "required": true,
            "type": "string",
            "description": "ID của tag"
          },
          {
            "name": "page",
            "in": "query",
            "type": "integer"
          },
          {
            "name": "limit",
            "in": "query",
            "type": "integer"
          }
        ],
        "responses": {
          "200": {
            "description": "List posts by tag",
            "schema": {
              "type": "object",
              "properties": {
                "success": {
                  "type": "boolean"
                },
                "data": {
                  "type": "object",
                  "properties": {
                    "items": {
                      "type": "array",
                      "items": {
                        "$ref": "#/definitions/Post"
                      }
                    },
                    "pagination": {
                      "$ref": "#/definitions/PaginationMeta"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/posts/by-status/{status}": {
      "get": {
        "tags": [
          "posts"
        ],
        "summary": "Lấy danh sách bài viết theo status",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "status",
            "in": "path",
            "required": true,
            "type": "string",
            "enum": [
              "draft",
              "published", 
              "archived",
              "pending",
              "rejected"
            ],
            "description": "Trạng thái bài viết: draft (bản nháp), published (đã xuất bản), archived (đã lưu trữ), pending (chờ duyệt), rejected (bị từ chối)"
          },
          {
            "name": "page",
            "in": "query",
            "type": "integer"
          },
          {
            "name": "limit",
            "in": "query",
            "type": "integer"
          }
        ],
        "responses": {
          "200": {
            "description": "List posts by status",
            "schema": {
              "type": "object",
              "properties": {
                "success": {
                  "type": "boolean"
                },
                "data": {
                  "type": "object",
                  "properties": {
                    "items": {
                      "type": "array",
                      "items": {
                        "$ref": "#/definitions/Post"
                      }
                    },
                    "pagination": {
                      "$ref": "#/definitions/PaginationMeta"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/categories": {
      "get": {
        "tags": [
          "categories"
        ],
        "summary": "Lấy danh sách danh mục",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "type",
            "in": "query",
            "type": "string",
            "enum": [
              "post",
              "page"
            ]
          },
          {
            "name": "parent",
            "in": "query",
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "List categories",
            "schema": {
              "type": "object",
              "properties": {
                "success": {
                  "type": "boolean"
                },
                "data": {
                  "type": "object",
                  "properties": {
                    "items": {
                      "type": "array",
                      "items": {
                        "$ref": "#/definitions/Category"
                      }
                    },
                    "pagination": {
                      "$ref": "#/definitions/PaginationMeta"
                    }
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "categories"
        ],
        "summary": "Tạo danh mục mới",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "in": "body",
            "name": "body",
            "required": true,
            "schema": {
              "$ref": "#/definitions/Category"
            }
          }
        ],
        "responses": {
          "201": {
            "description": "Created",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      }
    },
    "/tags": {
      "get": {
        "tags": [
          "tags"
        ],
        "summary": "Lấy danh sách tags",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "page",
            "in": "query",
            "type": "integer"
          },
          {
            "name": "limit",
            "in": "query",
            "type": "integer"
          },
          {
            "name": "category",
            "in": "query",
            "type": "string"
          },
          {
            "name": "isActive",
            "in": "query",
            "type": "boolean"
          }
        ],
        "responses": {
          "200": {
            "description": "List tags",
            "schema": {
              "type": "object",
              "properties": {
                "success": {
                  "type": "boolean"
                },
                "data": {
                  "type": "object",
                  "properties": {
                    "items": {
                      "type": "array",
                      "items": {
                        "$ref": "#/definitions/Tag"
                      }
                    },
                    "pagination": {
                      "$ref": "#/definitions/PaginationMeta"
                    }
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "tags"
        ],
        "summary": "Tạo tag mới",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "in": "body",
            "name": "body",
            "required": true,
            "schema": {
              "$ref": "#/definitions/Tag"
            }
          }
        ],
        "responses": {
          "201": {
            "description": "Created",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      }
    },
    "/tags/{tagId}": {
      "put": {
        "tags": [
          "tags"
        ],
        "summary": "Cập nhật tag",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "tagId",
            "in": "path",
            "required": true,
            "type": "string"
          },
          {
            "in": "body",
            "name": "body",
            "required": true,
            "schema": {
              "$ref": "#/definitions/Tag"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Updated",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      },
      "delete": {
        "tags": [
          "tags"
        ],
        "summary": "Xóa tag",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "tagId",
            "in": "path",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Deleted",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      }
    },
    "/upload": {
      "post": {
        "tags": [
          "media"
        ],
        "summary": "Upload file",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "consumes": [
          "multipart/form-data"
        ],
        "parameters": [
          {
            "name": "file",
            "in": "formData",
            "type": "file",
            "required": true,
            "description": "File to upload"
          },
          {
            "name": "folder",
            "in": "formData",
            "type": "string"
          },
          {
            "name": "alt",
            "in": "formData",
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "OK",
            "schema": {
              "$ref": "#/definitions/Media"
            }
          }
        }
      }
    },
    "/media": {
      "get": {
        "tags": [
          "media"
        ],
        "summary": "Lấy danh sách media",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "page",
            "in": "query",
            "type": "integer"
          },
          {
            "name": "limit",
            "in": "query",
            "type": "integer"
          },
          {
            "name": "type",
            "in": "query",
            "type": "string"
          },
          {
            "name": "folder",
            "in": "query",
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "List media",
            "schema": {
              "type": "object",
              "properties": {
                "success": {
                  "type": "boolean"
                },
                "data": {
                  "type": "object",
                  "properties": {
                    "items": {
                      "type": "array",
                      "items": {
                        "$ref": "#/definitions/Media"
                      }
                    },
                    "pagination": {
                      "$ref": "#/definitions/PaginationMeta"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/media/{mediaId}": {
      "put": {
        "tags": [
          "media"
        ],
        "summary": "Cập nhật thông tin media",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "mediaId",
            "in": "path",
            "required": true,
            "type": "string"
          },
          {
            "in": "body",
            "name": "body",
            "required": true,
            "schema": {
              "type": "object",
              "properties": {
                "alt": {
                  "type": "string"
                },
                "caption": {
                  "type": "string"
                },
                "folder": {
                  "type": "string"
                }
              }
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Updated",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      },
      "delete": {
        "tags": [
          "media"
        ],
        "summary": "Xóa media",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "mediaId",
            "in": "path",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Deleted",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      }
    },
    "/settings": {
      "get": {
        "tags": [
          "settings"
        ],
        "summary": "Lấy tất cả cài đặt",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "responses": {
          "200": {
            "description": "List settings",
            "schema": {
              "type": "object",
              "properties": {
                "success": {
                  "type": "boolean"
                },
                "data": {
                  "type": "object",
                  "properties": {
                    "items": {
                      "type": "array",
                      "items": {
                        "$ref": "#/definitions/Setting"
                      }
                    }
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "settings"
        ],
        "summary": "Tạo cài đặt mới",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "in": "body",
            "name": "body",
            "required": true,
            "schema": {
              "$ref": "#/definitions/Setting"
            }
          }
        ],
        "responses": {
          "201": {
            "description": "Created",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      }
    },
    "/settings/{settingId}": {
      "put": {
        "tags": [
          "settings"
        ],
        "summary": "Cập nhật cài đặt",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "settingId",
            "in": "path",
            "required": true,
            "type": "string"
          },
          {
            "in": "body",
            "name": "body",
            "required": true,
            "schema": {
              "$ref": "#/definitions/Setting"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Updated",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      },
      "delete": {
        "tags": [
          "settings"
        ],
        "summary": "Xóa cài đặt",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "settingId",
            "in": "path",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Deleted",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      }
    },
    "/contacts": {
      "post": {
        "tags": [
          "contacts"
        ],
        "summary": "Gửi form liên hệ (có tracking UTM)",
        "description": "API nhận form liên hệ từ người dùng kèm theo thông tin tracking nguồn truy cập (UTM, referrer, slug trang)",
        "parameters": [
          {
            "in": "body",
            "name": "body",
            "required": true,
            "schema": {
              "$ref": "#/definitions/ContactForm"
            }
          }
        ],
        "responses": {
          "201": {
            "description": "Contact form submitted successfully",
            "schema": {
              "type": "object",
              "properties": {
                "success": {
                  "type": "boolean"
                },
                "message": {
                  "type": "string"
                },
                "data": {
                  "type": "object",
                  "properties": {
                    "contactId": {
                      "type": "string",
                      "description": "ID của form liên hệ vừa tạo"
                    },
                    "trackingInfo": {
                      "$ref": "#/definitions/TrackingInfo"
                    }
                  }
                }
              }
            }
          },
          "400": {
            "description": "Bad Request - Invalid form data",
            "schema": {
              "$ref": "#/definitions/ErrorEnvelope"
            }
          },
          "422": {
            "description": "Validation Error",
            "schema": {
              "$ref": "#/definitions/ErrorEnvelope"
            }
          }
        }
      },
      "get": {
        "tags": [
          "contacts"
        ],
        "summary": "Lấy danh sách form liên hệ (Admin)",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "page",
            "in": "query",
            "type": "integer"
          },
          {
            "name": "limit",
            "in": "query",
            "type": "integer"
          },
          {
            "name": "source",
            "in": "query",
            "type": "string",
            "description": "Lọc theo nguồn truy cập (utm_source)"
          },
          {
            "name": "medium",
            "in": "query",
            "type": "string",
            "description": "Lọc theo phương tiện (utm_medium)"
          },
          {
            "name": "campaign",
            "in": "query",
            "type": "string",
            "description": "Lọc theo chiến dịch (utm_campaign)"
          },
          {
            "name": "fromDate",
            "in": "query",
            "type": "string",
            "format": "date",
            "description": "Lọc từ ngày"
          },
          {
            "name": "toDate",
            "in": "query",
            "type": "string",
            "format": "date",
            "description": "Lọc đến ngày"
          }
        ],
        "responses": {
          "200": {
            "description": "List contact forms with tracking data",
            "schema": {
              "type": "object",
              "properties": {
                "success": {
                  "type": "boolean"
                },
                "data": {
                  "type": "object",
                  "properties": {
                    "items": {
                      "type": "array",
                      "items": {
                        "$ref": "#/definitions/ContactFormWithTracking"
                      }
                    },
                    "pagination": {
                      "$ref": "#/definitions/PaginationMeta"
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/contacts/analytics": {
      "get": {
        "tags": [
          "contacts"
        ],
        "summary": "Thống kê nguồn truy cập form liên hệ",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "period",
            "in": "query",
            "type": "string",
            "enum": ["7days", "30days", "90days", "1year"],
            "default": "30days",
            "description": "Khoảng thời gian thống kê"
          },
          {
            "name": "groupBy",
            "in": "query",
            "type": "string",
            "enum": ["source", "medium", "campaign", "page", "day"],
            "default": "source",
            "description": "Nhóm thống kê theo"
          }
        ],
        "responses": {
          "200": {
            "description": "Contact form analytics",
            "schema": {
              "type": "object",
              "properties": {
                "success": {
                  "type": "boolean"
                },
                "data": {
                  "type": "object",
                  "properties": {
                    "totalContacts": {
                      "type": "integer",
                      "description": "Tổng số form liên hệ"
                    },
                    "bySource": {
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "source": {
                            "type": "string"
                          },
                          "count": {
                            "type": "integer"
                          },
                          "percentage": {
                            "type": "number"
                          }
                        }
                      }
                    },
                    "byMedium": {
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "medium": {
                            "type": "string"
                          },
                          "count": {
                            "type": "integer"
                          },
                          "percentage": {
                            "type": "number"
                          }
                        }
                      }
                    },
                    "topPages": {
                      "type": "array",
                      "items": {
                        "type": "object",
                        "properties": {
                          "pageSlug": {
                            "type": "string"
                          },
                          "pageTitle": {
                            "type": "string"
                          },
                          "count": {
                            "type": "integer"
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/contacts/{contactId}": {
      "get": {
        "tags": [
          "contacts"
        ],
        "summary": "Xem chi tiết form liên hệ",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "contactId",
            "in": "path",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Contact form detail",
            "schema": {
              "type": "object",
              "properties": {
                "success": {
                  "type": "boolean"
                },
                "data": {
                  "$ref": "#/definitions/ContactFormWithTracking"
                }
              }
            }
          }
        }
      },
      "delete": {   
        "tags": [
          "contacts"
        ],
        "summary": "Xóa form liên hệ",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "contactId",
            "in": "path",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Deleted",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      }
    },
    "/views/stats": {
      "get": {
        "tags": [
          "views"
        ],
        "summary": "Thống kê lượt xem",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "startDate",
            "in": "query",
            "type": "string",
            "format": "date"
          },
          {
            "name": "endDate",
            "in": "query",
            "type": "string",
            "format": "date"
          },
          {
            "name": "groupBy",
            "in": "query",
            "type": "string",
            "enum": [
              "day",
              "week",
              "month"
            ]
          }
        ],
        "responses": {
          "200": {
            "description": "View statistics",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      }
    },
    "/views/track": {
      "post": {
        "tags": [
          "views"
        ],
        "summary": "Track page view",
        "parameters": [
          {
            "in": "body",
            "name": "body",
            "required": true,
            "schema": {
              "$ref": "#/definitions/PageView"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "View tracked",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      }
    },
    "/views/top-pages": {
      "get": {
        "tags": [
          "views"
        ],
        "summary": "Top pages by views",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "limit",
            "in": "query",
            "type": "integer",
            "default": 10
          },
          {
            "name": "period",
            "in": "query",
            "type": "string",
            "enum": [
              "day",
              "week",
              "month"
            ]
          }
        ],
        "responses": {
          "200": {
            "description": "Top pages",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      }
    },
    "/experts": {
      "get": {
        "tags": [
          "experts"
        ],
        "summary": "Lấy danh sách expert",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "page",
            "in": "query",
            "type": "integer"
          },
          {
            "name": "limit",
            "in": "query",
            "type": "integer"
          },
          {
            "name": "search",
            "in": "query",
            "type": "string",
            "description": "Tìm kiếm theo tên expert"
          }
        ],
        "responses": {
          "200": {
            "description": "List experts",
            "schema": {
              "type": "object",
              "properties": {
                "success": {
                  "type": "boolean"
                },
                "data": {
                  "type": "object",
                  "properties": {
                    "items": {
                      "type": "array",
                      "items": {
                        "$ref": "#/definitions/Expert"
                      }
                    },
                    "pagination": {
                      "$ref": "#/definitions/PaginationMeta"
                    }
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "experts"
        ],
        "summary": "Tạo expert mới",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "in": "body",
            "name": "body",
            "required": true,
            "schema": {
              "$ref": "#/definitions/Expert"
            }
          }
        ],
        "responses": {
          "201": {
            "description": "Created",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      }
    },
    "/experts/{expertId}": {
      "get": {
        "tags": [
          "experts"
        ],
        "summary": "Lấy thông tin chi tiết expert",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "expertId",
            "in": "path",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Expert detail",
            "schema": {
              "type": "object",
              "properties": {
                "success": {
                  "type": "boolean"
                },
                "data": {
                  "$ref": "#/definitions/Expert"
                }
              }
            }
          }
        }
      },
      "put": {
        "tags": [
          "experts"
        ],
        "summary": "Cập nhật expert",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "expertId",
            "in": "path",
            "required": true,
            "type": "string"
          },
          {
            "in": "body",
            "name": "body",
            "required": true,
            "schema": {
              "$ref": "#/definitions/Expert"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Updated",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      },
      "delete": {
        "tags": [
          "experts"
        ],
        "summary": "Xóa expert",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "expertId",
            "in": "path",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Deleted",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      }
    },
    "/users/profile": {
      "get": {
        "tags": [
          "users"
        ],
        "summary": "Lấy thông tin profile",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "responses": {
          "200": {
            "description": "User profile",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      },
      "put": {
        "tags": [
          "users"
        ],
        "summary": "Cập nhật profile",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "in": "body",
            "name": "body",
            "required": true,
            "schema": {
              "$ref": "#/definitions/User"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Updated",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      }
    },
    "/users/change-password": {
      "post": {
        "tags": [
          "users"
        ],
        "summary": "Đổi mật khẩu",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "in": "body",
            "name": "body",
            "required": true,
            "schema": {
              "type": "object",
              "required": [
                "currentPassword",
                "newPassword"
              ],
              "properties": {
                "currentPassword": {
                  "type": "string"
                },
                "newPassword": {
                  "type": "string"
                }
              }
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Password changed",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      }
    },
    "/users": {
      "get": {
        "tags": [
          "users"
        ],
        "summary": "Lấy danh sách users (Admin only)",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "page",
            "in": "query",
            "type": "integer"
          },
          {
            "name": "limit",
            "in": "query",
            "type": "integer"
          },
          {
            "name": "role",
            "in": "query",
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "List users",
            "schema": {
              "type": "object",
              "properties": {
                "success": {
                  "type": "boolean"
                },
                "data": {
                  "type": "object",
                  "properties": {
                    "items": {
                      "type": "array",
                      "items": {
                        "$ref": "#/definitions/User"
                      }
                    },
                    "pagination": {
                      "$ref": "#/definitions/PaginationMeta"
                    }
                  }
                }
              }
            }
          }
        }
      },
      "post": {
        "tags": [
          "users"
        ],
        "summary": "Tạo user mới (Admin only)",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "in": "body",
            "name": "body",
            "required": true,
            "schema": {
              "$ref": "#/definitions/User"
            }
          }
        ],
        "responses": {
          "201": {
            "description": "Created",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      }
    },
    "/users/{userId}": {
      "put": {
        "tags": [
          "users"
        ],
        "summary": "Cập nhật user (Admin only)",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "userId",
            "in": "path",
            "required": true,
            "type": "string"
          },
          {
            "in": "body",
            "name": "body",
            "required": true,
            "schema": {
              "$ref": "#/definitions/User"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Updated",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      },
      "delete": {
        "tags": [
          "users"
        ],
        "summary": "Xóa user (Admin only)",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "userId",
            "in": "path",
            "required": true,
            "type": "string"
          }
        ],
        "responses": {
          "200": {
            "description": "Deleted",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      }
    },
    "/dashboard/overview": {
      "get": {
        "tags": [
          "dashboard"
        ],
        "summary": "Dashboard tổng quan",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "period",
            "in": "query",
            "type": "string",
            "enum": [
              "day",
              "week",
              "month"
            ]
          }
        ],
        "responses": {
          "200": {
            "description": "Overview data",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      }
    },
    "/search": {
      "get": {
        "tags": [
          "search"
        ],
        "summary": "Tìm kiếm trong hệ thống",
        "security": [
          {
            "BearerAuth": []
          }
        ],
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "type": "string",
            "required": true,
            "description": "Từ khóa tìm kiếm"
          },
          {
            "name": "type",
            "in": "query",
            "type": "string",
            "enum": [
              "posts",
              "users",
              "tags",
              "categories"
            ]
          },
          {
            "name": "limit",
            "in": "query",
            "type": "integer",
            "default": 10
          }
        ],
        "responses": {
          "200": {
            "description": "Search results",
            "schema": {
              "$ref": "#/definitions/SuccessEnvelope"
            }
          }
        }
      }
    }
  },
  "definitions": {
    "PaginationMeta": {
      "type": "object",
      "properties": {
        "currentPage": {
          "type": "integer",
          "format": "int32"
        },
        "totalPages": {
          "type": "integer",
          "format": "int32"
        },
        "totalItems": {
          "type": "integer",
          "format": "int32"
        },
        "itemsPerPage": {
          "type": "integer",
          "format": "int32"
        }
      }
    },
    "SuccessEnvelope": {
      "type": "object",
      "properties": {
        "success": {
          "type": "boolean"
        },
        "message": {
          "type": "string"
        },
        "data": {
          "type": "object"
        }
      }
    },
    "ContactForm": {
      "type": "object",
      "required": ["name", "email", "message"],
      "properties": {
        "name": {
          "type": "string",
          "description": "Họ tên người liên hệ",
          "example": "Nguyễn Văn An"
        },
        "email": {
          "type": "string",
          "format": "email",
          "description": "Email liên hệ",
          "example": "nguyen.van.an@email.com"
        },
        "phone": {
          "type": "string",
          "description": "Số điện thoại (optional)",
          "example": "0912345678"
        },
        "subject": {
          "type": "string",
          "description": "Tiêu đề liên hệ",
          "example": "Tư vấn về dịch vụ"
        },
        "message": {
          "type": "string",
          "description": "Nội dung tin nhắn",
          "example": "Tôi muốn được tư vấn về..."
        },
        "tracking": {
          "$ref": "#/definitions/TrackingInfo"
        }
      }
    },
    "TrackingInfo": {
      "type": "object",
      "description": "Thông tin tracking nguồn truy cập của người dùng",
      "properties": {
        "utm_source": {
          "type": "string",
          "description": "Nguồn truy cập (google, facebook, direct, etc.)",
          "example": "google"
        },
        "utm_medium": {
          "type": "string",
          "description": "Phương tiện truyền thông (cpc, organic, social, email, etc.)",
          "example": "cpc"
        },
        "utm_campaign": {
          "type": "string",
          "description": "Tên chiến dịch marketing",
          "example": "summer_promotion_2024"
        },
        "utm_term": {
          "type": "string",
          "description": "Từ khóa quảng cáo (nếu có)",
          "example": "bác sĩ thần kinh"
        },
        "utm_content": {
          "type": "string",
          "description": "Nội dung quảng cáo để phân biệt ads",
          "example": "banner_top"
        },
        "page_slug": {
          "type": "string",
          "description": "Slug của trang người dùng đang xem khi submit form",
          "example": "dich-vu-kham-than-kinh"
        },
        "page_title": {
          "type": "string",
          "description": "Tiêu đề trang người dùng đang xem",
          "example": "Dịch vụ khám thần kinh chuyên sâu"
        },
        "referrer": {
          "type": "string",
          "description": "URL trang web trước đó (nếu có)",
          "example": "https://www.google.com/"
        },
        "user_agent": {
          "type": "string",
          "description": "Thông tin trình duyệt",
          "example": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
        },
        "ip_address": {
          "type": "string",
          "description": "Địa chỉ IP người dùng",
          "example": "192.168.1.1"
        },
        "device_type": {
          "type": "string",
          "enum": ["desktop", "mobile", "tablet"],
          "description": "Loại thiết bị",
          "example": "mobile"
        },
        "session_id": {
          "type": "string",
          "description": "ID phiên làm việc của người dùng",
          "example": "sess_abc123def456"
        }
      }
    },
    "ContactFormWithTracking": {
      "type": "object",
      "properties": {
        "id": {
          "type": "string",
          "description": "ID form liên hệ"
        },
        "name": {
          "type": "string",
          "description": "Họ tên người liên hệ"
        },
        "email": {
          "type": "string",
          "description": "Email liên hệ"
        },
        "phone": {
          "type": "string",
          "description": "Số điện thoại"
        },
        "subject": {
          "type": "string",
          "description": "Tiêu đề"
        },
        "message": {
          "type": "string",
          "description": "Nội dung tin nhắn"
        },
        "status": {
          "type": "string",
          "enum": ["new", "reading", "replied", "closed"],
          "description": "Trạng thái xử lý",
          "default": "new"
        },
        "tracking": {
          "$ref": "#/definitions/TrackingInfo"
        },
        "created_at": {
          "type": "string",
          "format": "date-time",
          "description": "Thời gian tạo"
        },
        "updated_at": {
          "type": "string",
          "format": "date-time",
          "description": "Thời gian cập nhật"
        }
      }
    },
    "ErrorEnvelope": {
      "type": "object",
      "properties": {
        "success": {
          "type": "boolean"
        },
        "message": {
          "type": "string"
        },
        "error": {
          "type": "string"
        }
      }
    },
    "Post": {
      "type": "object",
      "required": [
        "title_vi",
        "title_en",
        "content_vi",
        "content_en"
      ],
      "properties": {
        "Post_ID": {
          "type": "string",
          "description": "ID của bài viết"
        },
        "User_Id": {
          "type": "string",
          "description": "ID của user tạo bài viết"
        },
        "status": {
          "type": "string",
          "enum": ["draft", "published", "archived", "pending", "rejected"],
          "description": "Trạng thái bài viết"
        },
        "title_vi": {
          "type": "string",
          "description": "Tiêu đề tiếng Việt"
        },
        "title_en": {
          "type": "string",
          "description": "Tiêu đề tiếng Anh"
        },
        "description_vi": {
          "type": "string",
          "description": "Mô tả ngắn tiếng Việt"
        },
        "description_en": {
          "type": "string",
          "description": "Mô tả ngắn tiếng Anh"
        },
        "content_vi": {
          "type": "string",
          "description": "Nội dung tiếng Việt"
        },
        "content_en": {
          "type": "string",
          "description": "Nội dung tiếng Anh"
        },
        "Expert_ID": {
          "type": "string",
          "description": "ID của expert liên quan"
        },
        "slug_vi": {
          "type": "string",
          "description": "Slug tiếng Việt"
        },
        "slug_en": {
          "type": "string",
          "description": "Slug tiếng Anh"
        },
        "view_count": {
          "type": "integer",
          "description": "Số lượt xem"
        },
        "create_At": {
          "type": "string",
          "format": "date-time",
          "description": "Thời gian tạo"
        },
        "update_At": {
          "type": "string",
          "format": "date-time",
          "description": "Thời gian cập nhật"
        }
      }
    },
    "Category": {
      "type": "object",
      "required": [
        "name"
      ],
      "properties": {
        "id": {
          "type": "string",
          "description": "ID của category"
        },
        "name": {
          "type": "string",
          "description": "Tên category"
        },
        "slug": {
          "type": "string",
          "description": "Slug của category"
        },
        "description": {
          "type": "string",
          "description": "Mô tả category"
        },
        "parent": {
          "type": "string",
          "description": "ID của category cha"
        },
        "type": {
          "type": "string",
          "enum": ["post", "page"],
          "description": "Loại category"
        }
      }
    },
    "Tag": {
      "type": "object",
      "required": [
        "Tag_Name_vi",
        "Tag_Name_en"
      ],
      "properties": {
        "Tag_ID": {
          "type": "string",
          "description": "ID của tag"
        },
        "Tag_Name_vi": {
          "type": "string",
          "description": "Tên tag tiếng Việt"
        },
        "Tag_Name_en": {
          "type": "string",
          "description": "Tên tag tiếng Anh"
        }
      }
    },
    "Media": {
      "type": "object",
      "required": [
        "filename",
        "url"
      ],
      "properties": {
        "id": {
          "type": "string",
          "description": "ID của media"
        },
        "filename": {
          "type": "string",
          "description": "Tên file"
        },
        "url": {
          "type": "string",
          "format": "uri",
          "description": "URL của file"
        },
        "type": {
          "type": "string",
          "description": "Loại file (image, video, document)"
        },
        "size": {
          "type": "integer",
          "description": "Kích thước file (bytes)"
        },
        "alt": {
          "type": "string",
          "description": "Alt text cho ảnh"
        },
        "caption": {
          "type": "string",
          "description": "Caption cho media"
        },
        "folder": {
          "type": "string",
          "description": "Thư mục chứa file"
        },
        "uploadedAt": {
          "type": "string",
          "format": "date-time",
          "description": "Thời gian upload"
        }
      }
    },
    "Setting": {
      "type": "object",
      "required": [
        "Value_vi",
        "Value_en"
      ],
      "properties": {
        "Setting_ID": {
          "type": "string",
          "description": "ID của setting"
        },
        "Value_vi": {
          "type": "string",
          "description": "Giá trị setting tiếng Việt"
        },
        "Value_en": {
          "type": "string",
          "description": "Giá trị setting tiếng Anh"
        },
        "createt_At": {
          "type": "string",
          "format": "date-time",
          "description": "Thời gian tạo"
        },
        "update_At": {
          "type": "string",
          "format": "date-time",
          "description": "Thời gian cập nhật"
        }
      }
    },
    "Expert": {
      "type": "object",
      "required": [
        "Full_name",
        "Image_ID"
      ],
      "properties": {
        "Expert_ID": {
          "type": "string",
          "description": "ID của expert"
        },
        "Full_name": {
          "type": "string",
          "description": "Họ tên đầy đủ của expert"
        },
        "Image_ID": {
          "type": "string",
          "description": "ID ảnh đại diện của expert"
        }
      }
    },
    "User": {
      "type": "object",
      "required": [
        "email"
      ],
      "properties": {
        "User_Id": {
          "type": "string",
          "description": "ID của user"
        },
        "Email": {
          "type": "string",
          "format": "email",
          "description": "Email của user"
        },
        "Password_hash": {
          "type": "string",
          "description": "Hash mật khẩu"
        },
        "Role_ID": {
          "type": "string",
          "description": "ID role của user"
        }
      }
    },
    "PageView": {
      "type": "object",
      "required": [
        "url",
        "title"
      ],
      "properties": {
        "url": {
          "type": "string",
          "description": "URL của trang"
        },
        "title": {
          "type": "string",
          "description": "Tiêu đề trang"
        },
        "userAgent": {
          "type": "string",
          "description": "User agent"
        },
        "ip": {
          "type": "string",
          "description": "IP address"
        },
        "referrer": {
          "type": "string",
          "description": "Referrer URL"
        }
      }
    }
  }
}
module.exports = spec;
// @ts-ignore
if (typeof window !== 'undefined') {
  // @ts-ignore
  window.swaggerDocument = spec;
}