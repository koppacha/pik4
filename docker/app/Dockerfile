FROM php:8.3-apache

  # Composer
  ARG composer_ver=2
  ADD https://github.com/mlocati/docker-php-extension-installer/releases/latest/download/install-php-extensions /usr/local/bin/
  RUN chmod +x /usr/local/bin/install-php-extensions && sync \
    && install-php-extensions @composer-${composer_ver}
  
  # その他パッケージ、PHP拡張
  RUN apt-get update \
    # unzip (composer create-project で必要)
    && apt-get install -y --no-install-recommends unzip \
    # Vim
    && apt-get install -y --no-install-recommends vim \
    # PHP BCMath
    && docker-php-ext-install bcmath \
    # PHP GD
    # && apt-get install -y zlib1g-dev libpng-dev libjpeg62-turbo-dev \
    # && docker-php-ext-configure gd --with-jpeg \
    # && docker-php-ext-install -j$(nproc) gd \
    # PHP intl
    && apt-get install -y --no-install-recommends libicu-dev \
    && docker-php-ext-install intl \
    # PHP PDO MySQL
    && docker-php-ext-install pdo_mysql mysqli \
    # PHP OpenSSL
    && apt-get install -y --no-install-recommends libssl-dev openssl ssl-cert \
    # mod_rewrite 有効化
    && a2enmod rewrite ssl \
    && a2ensite default-ssl \
    && rm -rf /var/lib/apt/lists/*
  
  # php.iniの追加設定
  RUN echo "file_uploads = On\n" \
    "memory_limit = 500M\n" \
    "upload_max_filesize = 500M\n" \
    "post_max_size = 500M\n" \
    "max_execution_time = 600\n" \
    > /usr/local/etc/php/conf.d/uploads.ini

# apache.confの追加設定
  RUN touch /etc/apache2/sites-enabled/my-httpd.conf
  RUN echo "ServerName localhost:80\n" \
  > /etc/apache2/sites-enabled/my-httpd.conf
